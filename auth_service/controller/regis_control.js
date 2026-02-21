const Joi = require("joi");
const reg_model = require("../model/auth_model");
const reg_validator = require("../validator/regis_validate");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { response } = require("express");


exports.regis_post = async (req, res) => {
  try {
    const { error, value } = reg_validator.regis(req.body);
    if (error) {
      return res.status(400).json({
        error: true,
        message: "Invalid data",
        data: error.details.map((err) => err.message.replace(/"/g, "")),
      });
    }

    const saltround = 10;
    value.password = await bcrypt.hash(value.password, saltround);      // hasing the password 
    console.log("before calling the model");

    const result = await reg_model.postregis(value);        // model call

    console.log("inside the model");
    return res.json({
      error: false,
      message: "Registered successfully....",
    });
  } catch (err) { 
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        error: true,
        message: "Invalid data",
        data: "E-mail already exist",
      });
    }

    return res.status(500).json({
      error: true,
      message: "Internal error",
    });
  }
};

exports.login_auth = async (req, res) => {
  try {
    const { error, value } = reg_validator.login(req.body);
    if (error) {
      return res.status(400).json({
        error: true,
        message: "Invalid Data",
        data: error.details.map((err) => err.message.replace(/"/g, "")),
      });
    }

    const { email, password } = value;
    const result = await reg_model.postlogin({ email });
    if (result.length === 0) {
      return res.status(400).json({
        error: true,
        message: "Such an email does not exist",
      });
    }
    const user = result[0];
    const ismatch = await bcrypt.compare(password, user.password); // Compare always returns true OR false
    if (ismatch) {
      const token = jwt.sign({ id: user.id, email: user.email, role: user.role },"mySuperSecretKey123!",{ expiresIn: "1h" },);
        return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
      });
    } else {
      return res.status(400).json({
        error: true,
        message: "Incorrect password",
      });
    }
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      error: true,
      message: "Internal Server Error",
    });
  }
};

exports.updateEmail = async (req, res) => {
  const { email } = req.body;
  const userId = req.user.id;
  console.log("email is...",email);
  console.log("id is..",userId);
  
  
  if (!email)
    return res.status(400).json({
      error: true,
      message: "Email required",
    });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    return res.status(400).json({
      error: true,
      message: "Invalid email format",
    });

  try {
      const user = await reg_model.getUserById(userId);
      if(user.email == email){
        return res.status(400).json({
        error: true,
        message: "Email already updated",
      });
      }
    const affectedRows = await reg_model.updatemail(email, userId);

    return res.status(200).json({
      error: false,
      message: "Email updated successfully",
    });
  } catch (err) {
    console.error("DB Error:", err);

    // Duplicate email in DB
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        error: true,
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      error: true,
      message: "Database error",
    });
  }
};
