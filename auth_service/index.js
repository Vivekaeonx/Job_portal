const express = require("express");
const app = express();          
app.use(express.json());
const auth_routes= require("./route/auth_route");



app.use("/api",auth_routes)

const PORT = 3000;   
app.listen(PORT, () => {
  console.log(` 🚀Auth service running on http://localhost:${PORT}`);
});