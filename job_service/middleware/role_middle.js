const recruiter =(req,res,next)=>{
    if(req.user.role !== "recruiter"){
            return res.status(403).json({
                message:"Access denied: Only recruiter"
            })
    }
    next();
}

const user =(req,res,next) =>{
            if(req.user.role !== "user"){
                return res.status(403).json({
                    message:"Access denied: Only user"
                })
            }
            next();
}


module.exports ={
    recruiter,
    user
}