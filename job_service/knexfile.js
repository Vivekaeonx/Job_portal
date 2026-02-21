// const { development } = require("../job_service/knexfile");
// const { connect } = require("../notification_service/routes/notifi_route");

module.exports={
        development :{
            client:"mysql2",
            connection:{
                host: "127.0.0.1",
                user: "root",
                password: "Root@123",
                database: "job_service",
                port: "3306"
            }


        }
}