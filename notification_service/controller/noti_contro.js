const nodemailer = require("nodemailer");



exports.sendEmail = async (req, res) => {
  const {to,subject, text } = req.body;
 // console.log("boday is ....",req.body);
  
  if (!to || !subject || !text) {
      return res.status(400).json({ 
        error: true,
         message: "Missing required fields"
       });
   }
  console.log("here.....!",to , subject, text);

  try {
     const transporter = nodemailer.createTransport({
      
      service: "gmail",
      port: 587,
      secure: false,
      family: 4,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: "viwek.9877@gmail.com",
      to : to ,
      subject,
      text,
    });

    res.status(200).json({
      error: false,
      message: "Email sent successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: true,
      message: "Failed to send email",
    });
  }
};
