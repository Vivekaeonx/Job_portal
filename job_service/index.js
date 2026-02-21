const express = require("express");
const app = express();
app.use(express.json())
const db = require("./config/db")
const job_routes = require("./route/job_route");

app.use("/job",job_routes)


const PORT = 30001;
app.listen(PORT,() =>{
        console.log(`http://localhost:${PORT}`);
})

