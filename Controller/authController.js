const User = require("../model/userMode")
const bcrypt=require("bcryptjs")


exports.registerUser=async (req,res)=>{

    // const username=req.body.username
    // const email=req.body.email
    // const userNumber=req.body.userNumber
    // const password=req.body.password
    const{username,email,userNumber,password}=req.body
    if(!username|| !email|| !userNumber|| !password){
        return res.status(400).json({
            message:"please provide username,email,userNumber,password"
        })
    }
    const userFound=await User.find({userEmail:email})
    if(userFound.length>0){
        return res.status(400).json({
            message:"user with that email already registred",
            data:[]
        })
    }
  
const userData=await User.create({
   userName:username,
   userEmail:email,
   userNumber:userNumber,
   userPassword:bcrypt.hashSync(password,8)
})
    res.status(201).json({
        message:"registration successfully",
        data:userData
    })
}

exports.loginUser= async(req,res)=>{
    const{email,password}=req.body
    console.log(email,password)

if(!email || !password){
   return  res.status(400).json({
    message:"email,password most be provide"
})
}

const userfound= await User.find({userEmail:email})
if(userfound.length==0){
    return res.status(400).json({
        message:"this email is not register",
    })
}

const isMatched=bcrypt.compareSync(password,userfound[0].userPassword)
if(isMatched){
      res.status(200).json({
    message:"user logged in successfully",
    data:userfound
  }) 
}else{
    res.status(400).json({
        message:"Invalid password"
    })
}




}