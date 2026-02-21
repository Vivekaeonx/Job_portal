const express = require("express");
const router = express.Router();
const route_controller = require("../controller/job_controller");
const authMiddleware = require("../middleware/auth_middle");
const role_middleware = require("../middleware/role_middle");
//const upload = require("../middleware/multler_middle");
const { upload, multerErrorHandler } = require("../middleware/multler_middle");  

router.get("/user",authMiddleware,role_middleware.user,route_controller.listjobs)
router.post("/resume",authMiddleware,role_middleware.user,upload.single("resume"),multerErrorHandler,route_controller.insertResume);
router.put("/resumeupdate",authMiddleware,role_middleware.user,upload.single("resume"),multerErrorHandler,route_controller.updateResume);

router.put("/mail_up",authMiddleware,role_middleware.user,route_controller.updateEmailFromJob)




router.post("/recruiter",authMiddleware,role_middleware.recruiter,route_controller.recruit_contro);
router.put("/recruiterupdate/:id",authMiddleware,role_middleware.recruiter,route_controller.recruiter_up); 
router.delete("/recruiterdelte/:id",authMiddleware,role_middleware.recruiter,route_controller.recruiter_del);

router.get("/recruiterget",authMiddleware,role_middleware.recruiter,route_controller.recuiter_list)




module.exports= router;
