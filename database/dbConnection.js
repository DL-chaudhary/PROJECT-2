const mongoose=require("mongoose")



 exports.databaseConnect=async ()=>{
   await mongoose.connect(process.env.URI)
   console.log("Database is connected sucessfully")
}
