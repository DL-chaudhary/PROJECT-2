const express = require("express")
 const {databaseConnect }= require("./database/dbConnection")
require("dotenv").config()
const authRouter=require("./Routes/authRoute")


const app=express()
app.use(express.json())

 databaseConnect()

 
app.use("/api/auth/",authRouter)
app.listen(process.env.PORT,()=>{
    console.log("server is running")
})