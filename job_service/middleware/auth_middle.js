const jwt =require("jsonwebtoken");
 
const authMiddleware =(req,res,next) =>{
    try{

                const authHeader =req.headers.authorization
                
                if(!authHeader){
                    return res.status(401).json({
                            message: "Authorization is missing..."
                  })
                }
                const token= authHeader.split(" ")[1]   // the token has 2 parts in the 2nd part the token us there so we used array  to get that token 
                if(!token){
                   return res.status(401).json({
                    message: "Token is missing..."
                   })
                }
                const decoded = jwt.verify(token, "mySuperSecretKey123!");

                req.user={
                    id : decoded.id,
                    email : decoded.email,
                    role: decoded.role
                };
                next();
                
    }catch(error){
            return res.status(401).json({
                message: "Invalid or expired token"
            })
    }
}

module.exports = authMiddleware;




