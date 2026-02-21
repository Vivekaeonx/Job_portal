require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
app.use(express.json());



app.use(cors());
app.use(express.json());

const notificationRoutes = require("./routes/notifi_route");

app.use("/notification", notificationRoutes);

const PORT = 3003;
app.listen(PORT,() =>{
        console.log(`http://localhost:${PORT}`);
})