const job_model = require("../model/job_model");
const job_validation = require("../validator/job_validator");
const multer = require("multer");
const { Router } = require("express");
const axios = require("axios");

exports.recruit_contro = async (req, res) => {
  try {
    const { error, value } = job_validation.recruit_vali(req.body);

    if (error) {
      return res.status(400).json({
        error: true,
        message: "Invalid Data",
        data: error.details.map((err) => err.message.replace(/"/g, "")),
      });
    }

    value.created_by = req.user.id;

    // 🔹 Pass full validated value to model
    const result = await job_model.recruiter_model(value);

    return res.status(201).json({
      error: false,
      message: "JOB created successfully",
    });
  } catch (err) {
    // Handle duplicate entry error
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        error: true,
        message: "JOB already posted",
      });
    }

    console.error("Database Error:", err);

    return res.status(500).json({
      error: true,
      message: "Database error",
    });
  }
};

exports.listjobs = async (req, res) => {
  try {
    const { error, value } = job_validation.page_vali(req.query);
    if (error) {
      return res.status(400).json({
        error: true,
        message: "Invalid data",
        data: error.details.map((err) => err.message.replace(/"/g, "")),
      });
    }
    const { limit, offset, search } = value;

    const result = await job_model.getjob(limit, offset, search);
    return res.status(200).json({
      error: false,
      data: result,
    });
  } catch (err) {
    console.error("Database Error:", err);
    return res.status(500).json({
      error: true,
      message: "Database error",
    });
  }
};

// exports.insertResume = async (req, res) => {             // async await  insert resume without e-mail

//   try {
//     const userId = req.user.id;

//     if (!req.file) {
//       return res.status(400).json({
//         error: true,
//         message: "Please upload your resume",
//       });
//     }

//     const resumePath = req.file.path;

//     const result = await job_model.findResumeByUserId(userId);
//    // console.log(job_model.findResumeByUserId(userId));
//     if (result.length > 0) {
//       return res.status(400).json({
//         error: true,
//         message: "Resume already uploaded",
//       });
//     }

//     // 👇 This runs ONLY if above condition fails
//    await job_model.insertresume(userId, resumePath);

//     return res.status(201).json({
//       error: false,
//       message: "Resume uploaded successfully",
//     });

//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({
//       error: true,
//       message: "Internal server error",
//     });
//   }
// };


exports.insertResume = async (req, res) => {
  const userId = req.user.id;
  const userEmail = req.user.email;

  // 1️⃣ Check if file is uploaded
  if (!req.file) {
    return res.status(400).json({
      error: true,
      message: "Please upload your resume",
    });
  }

  const resumePath = req.file.path;

  // 2️⃣ Check if resume already exists
  let existingResume;
  try {
    existingResume = await job_model.findResumeByUserId(userId);
  } catch (dbErr) {
    console.error("DB error while checking resume:", dbErr);
    return res.status(500).json({
      error: true,
      message: "Database error while checking existing resume",
    });
  }

  if (existingResume.length > 0) {
    return res.status(400).json({
      error: true,
      message: "Resume already exists",
    });
  }

  // 3️⃣ Insert resume using Knex
  try {
    await job_model.insertresume(userId, resumePath); // knex insert
  } catch (dbErr) {
    console.error("DB error while inserting resume:", dbErr);
    return res.status(500).json({
      error: true,
      message: "Database error while uploading resume",
    });
  }

  // 4️⃣ Send notification asynchronously
  try {
    await axios.post("http://localhost:3003/notification/send-email", {
      to: userEmail,
      subject: "Resume Uploaded",
      text: "Your resume was uploaded successfully.",
    });
    console.log("Notification sent successfully");
  } catch (notifyErr) {
    console.error("Notification error is....:", notifyErr.message);
    // Do not block success response
  }

  // 5️⃣ Success response
  return res.status(201).json({
    error: false,
    message: "Resume uploaded successfully",
  });
};





exports.updateResume = async (req, res) => {
  try {
    const userId = req.user.id;

    if (!req.file) {
      return res.status(400).json({
        error: true,
        message: "Please upload resume",
      });
    }

    const resumePath = req.file.path;

    //  Check existing resume
    const existingResume = await job_model.findResumeByUserId(userId);

    if (existingResume.length === 0) {
      return res.status(404).json({
        error: true,
        message: "Resume already exist",
      });
    }

    // 🔄 Update resume
    const updatedRows = await job_model.updateresume(userId, resumePath);

    if (updatedRows === 0) {
      return res.status(400).json({
        error: true,
        message: "Resume not updated",
      });
    }

    return res.status(200).json({
      error: false,
      message: "Resume updated successfully",
    });
  } catch (err) {
    console.error("Update Resume Error:", err);

    return res.status(500).json({
      error: true,
      message: "Database error",
    });
  }
};


exports.recruiter_up = async (req, res) => {
  try {
    const Id = parseInt(req.params.id); // Make sure it's a number
    const userId = req.user.id;

    if (!Id || isNaN(Id)) {
      return res.status(400).json({
        error: true,
        message: "Invalid job ID",
      });
    }

    // Joi validation for request body
    const { error, value } = job_validation.recruit_vali(req.body);
    if (error) {
      return res.status(400).json({
        error: true,
        message: "Invalid Data",
        data: error.details.map((err) => err.message.replace(/"/g, "")),
      });
    }
    const data = { ...value, id: Id };
    const existingJob = await job_model.findJobById(Id);
    if (!existingJob || existingJob.length === 0) {
      return res.status(404).json({
        error: true,
        message: "Such a job does not exist",
      });
    }

    // Step 2: Update job with ownership check
    const updateResult = await job_model.updatejob(data, userId);

    if (updateResult === 0) {
      return res.status(403).json({
        error: true,
        message: "You can only update your own job",
      });
    }

    return res.status(200).json({
      error: false,
      message: "Job updated sucessfully",
    });
  } catch (err) {
    console.error("Update Job Error:", err);
    return res.status(500).json({
      error: true,
      message: "Internal server error",
    });
  }
};

exports.recruiter_del = async (req, res) => {
  try {
    const Id = parseInt(req.params.id);
    const userId = req.user.id;

    if (!Id || isNaN(Id)) {
      return res.status(400).json({
        error: true,
        message: "Invalid job ID",
      });
    }

    // Step 1: Check if job exists
    const existingJob = await job_model.findJobById(Id);
    if (!existingJob || existingJob.length === 0) {
      return res.status(404).json({
        error: true,
        message: "Such a job does not exist",
      });
    }

    // Step 2: Delete job (ownership enforced in the model)
    const deleteResult = await job_model.deletejob(Id, userId);
    console.log("ID is......", Id);

    if (deleteResult === 0) {
      return res.status(403).json({
        error: true,
        message: "You can delete only your own job",
      });
    }

    return res.status(200).json({
      error: false,
      message: "Job deleted successfully",
    });
  } catch (err) {
    console.error("Delete Job Error:", err);
    return res.status(500).json({
      error: true,
      message: "Database error",
    });
  }
};

exports.recuiter_list = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await job_model.recuiter_get(userId); // call the model

    return res.status(200).json({
      error: false,
      message: "Data fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("DB Error:", error);
    return res.status(500).json({
      error: true,
      message: "Database error",
    });
  }
};

console.log("Axios type:", typeof axios);
exports.updateEmailFromJob = async (req, res) => {
  const authHeader = req.headers.authorization; // ✅ define it here
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      error: true,
      message: "Email required",
    });
  }

  try {
    const response = await axios.put("http://localhost:3000/api/update-email",{ email },
      {
        headers: { Authorization: authHeader },
      },
    );

    return res.status(200).json(response.data);
  } catch (err) {
    console.log("FULL AXIOS ERROR:", err.response?.data);

    return res.status(err.response?.status || 500).json({
      error: true,
      message: err.response?.data || err.message,
    });
  }
};
