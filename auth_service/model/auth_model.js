const db = require("../config/db");

// exports.postregis= (data,cb) => {            // Register without knex
//     const sql = `insert into user(name,email,role,password) values(?,?,?,?) `
//     //console.log([data.name, data.email, data.role, data.password]);
//     db.query(sql,[data.name,data.email,data.role,data.password],cb)
// }

exports.postregis = async (data) => {
  try {
    const result = await db("user").insert({
      name: data.name,
      email: data.email,
      role: data.role,
      password: data.password
    });

    return result;
  } catch (error) {
    throw error;
  }
};
// exports.postlogin =(email,cb) =>{                                // raw SQL post job
//     const sql = `select * from user where email=?`
//     //console.log([data.email])

//     db.query(sql,[email],cb)
// }

exports.postlogin = async(data) =>{                                   // same model with async await login
    try{
      const result = await db("user").select("*").where({
          email : data.email
      });
      return result;
    }
    catch(error){
      throw(error)
    }
}
// exports.postlogin = (data, callback) => {                    // same model with callback login
//   db("user")
//     .select("*")
//     .where({ email: data.email })
//     .then((result) => callback(null, result))
//     .catch((err) => callback(err, null));
// };


// exports.updatemail = (data, userId, cb) => {
//   const sql = `UPDATE user SET email = ? WHERE id = ?`;
//   db.query(sql, [data.email, userId], cb);
// };

exports.getUserById = (userId) => {
  return db("user").where({ id: userId }).select("*").first();
};

exports.updatemail = (email,userId) =>{
  try{
          const result = db("user")
          .where({id: userId})
          .update({email : email})
          return result;
  }catch(err){
      throw err
  }
}


