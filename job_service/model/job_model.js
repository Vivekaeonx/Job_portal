// const { useId } = require("react");
const db = require("../config/db")



// exports.recruiter_model= (Data,cb) => {            // job create without knex
//         const sql =`insert into job(job_title,location,description,created_by) values(?,?,?,?)`
//         db.query(sql,[Data.job_title,Data.location,Data.description,Data.created_by],cb)
// }

exports.recruiter_model= async(data) =>{            
      try{
          const result = await db("job").insert({
                job_title : data.job_title,
                location : data.location,
                description: data.description,
                created_by: data.created_by,
          })
          return result;
      }catch(error){
        throw error
      }
}



// exports.getjob = (limit, offset, search, cb) => {          // listning job without knex
//   let sql = "SELECT * FROM job WHERE 1=1";
//   let values = [];

//   // search in job_title OR location
//   if (search) {
//     sql += " AND (job_title LIKE ? OR location LIKE ?)";
//     values.push(`%${search}%`, `%${search}%`);
//   }

//   // pagination
//   sql += " LIMIT ? OFFSET ?";
//   values.push(limit, offset);

//   db.query(sql, values, cb);
// };

exports.getjob = async (limit, offset, search) => {
  try {
    const query = db("job").select("*")
      .modify((qb) => {
        if (search) {
          qb.where(function () {
            this.where("job_title", "like", `%${search}%`)
                .orWhere("location", "like", `%${search}%`)
          });
        }
      })
      .limit(limit)
      .offset(offset);

    const result = await query;
    return result;

  } catch (error) {
    throw error;
  }
};


// exports.insertresume =(userId,resumePath,cb) =>{                             // Insert the RESUME without knex 
//      const sql = `insert into user(user_id,resume_path) values(?, ?)`
//       db.query(sql,[userId,resumePath],cb)
// }


// exports.findResumeByUserId = (userId, cb) => {           // find resume without knex
//   const sql = "SELECT resume_path FROM user WHERE user_id = ?";
//   db.query(sql, [userId], cb);
// };

exports.findResumeByUserId = async (userId) =>{
  try{
          const result = await db("user").select("resume_path").where({
            user_id :userId
          })
        return result;
  }catch(err){
          throw err
  }
}
exports.insertresume =async(userId,resume_path) =>{
      try{
            const result = db("user").insert({
                  user_id : userId,
                  resume_path: resume_path
            })
            return result;
      }catch(err){
        throw err
      }
}

// exports.updateresume = (userId,resumePath,cb) =>{                           // Update the resume without knex
//  const sql = `update user set resume_path = ? where user_id = ?`
//   db.query(sql,[resumePath,userId],cb)
// }


exports.updateresume = async (userId, resumePath) => {
  try {
    const result = await db("user")
      .where({ user_id: userId })
      .update({ resume_path: resumePath });

    return result;

  } catch (error) {
    throw error;
  }
};



exports.updatemail = (email, userId, cb) => {
  const sql = `UPDATE user SET email = ? WHERE id = ?`;
  console.log("MODEL SQL:", sql, email, userId);
  db.query(sql, [email, userId], (err, result) => {
    console.log("MODEL CALLBACK ERR:", err);
    console.log("MODEL CALLBACK RESULT:", result);
    cb(err, result);
  });
};


exports.findJobById = async (id) => {
  try {
    const result = await db("job")
      .select("id")     
      .where({ id: id });

    return result;       
  } catch (error) {
    throw error;          
  }
};

exports.updatejob = async (data,userId) =>{
        try{
              const result = await db("job").where({
                id : data.id,
                created_by : userId
              }).update({
                location: data.location,
                job_title: data.job_title,
                description: data.description
              })
              return result
        }catch(err){
              throw err;
        }
}
// exports.updatejob = (data, userId, cb) => {                                   // update job without knex
//   const sql = `UPDATE job SET location = ?, job_title = ?, description = ? WHERE id = ? AND created_by = ?`;
//   db.query(sql,[data.location, data.job_title, data.description, data.id, userId],cb);
// };


exports.deletejob = async(Id,userId) =>{
      try{
              const result = await db("job").where({ id: Id, created_by: userId }).del();
              return result;
      }catch(error){
            throw error
      }
}
// exports.deletejob =(Id,userId,cb) =>{      delete job withput knex                                          
//   const sql = `DELETE FROM job WHERE id = ? AND created_by = ?`
//   db.query(sql,[Id,userId],cb);
// }




exports.recuiter_get = async (userId) => {
  try {
    const result = await db("job").select("*").where({ 
      created_by: userId 
    });
    return result; // ✅ return the result
  } catch (err) {
    throw err; // throw to controller
  }
};
// exports.recuiter_get = (id,cb) =>{                       // recuiter listning raw query without knex
//       const sql = `select * from job where created_by = ? `
//       db.query(sql,[id],cb)
// }



exports.getuser = (id) =>{
  try{
                const result = db("job").where({id: id}).select("user");
                return result
  }catch(error){
        throw error
  }
}