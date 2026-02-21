const Joi = require('joi');

exports.regis =(data) =>{
    const schema = Joi.object({
          name: Joi.string().trim().min(1).pattern(/^[A-Za-z ]+$/).required().messages({
            "string.base" :"Name must be string",
            "string.pattern.base" : "Name must contain Alphabets",
            "any.required" : "Name is required",
        }),
        email: Joi.string().pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/).required().messages({
            "string.pattern.base": "Email have specific pattern",
            "any.required": "E-mail is required",
        }),
        role: Joi.string().required().valid("user","recruiter").messages({
                "string.base" : "Must be string",
                "any.required": "Role is required",
        }),
       password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$')).required().messages({
            "string.pattern.base": "Password must contain upperacase,lowercase,special symbol and numerics",
            "any.required": "Password is required"
               })
    })
    return schema.validate(data,{abortEarly : false});
}


exports.login =(data) =>{
   const schema = Joi.object({
      email: Joi.string().pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/).required().messages({
        "string.pattern.base" : "E-mail must have a specific pattern",
        "any.required": "E-mail is required",
      }),
      password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$')).required().messages({
        "string.pattern.base" : "Password must contain uppercase,Lowercase,special symbol and number",
        "any.required" : "Password is required"
      })
   })
    return schema.validate(data,{abortEarly : false});
}
