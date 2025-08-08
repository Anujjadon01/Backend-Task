import express from "express";
import userModel from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const AuthRoutes = express.Router();

AuthRoutes.post("/register", async (req, res) => {
  const { username, email, password, role } = req.body;
  try {
    let user = await userModel.findOne({ email });
    if (user) {
      return res.status(404).json({ message: "user already exist" });
    }

    console.log("roleee",role);
    

    const hashpass = await bcrypt.hash(password, 10);
    console.log("pass",hashpass);
    

    user = new userModel({ username, email, password: hashpass, role });
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role });
  } catch (error) {
      console.log(error);
  return res.status(500).json({ message: "server error" });
  }
});

AuthRoutes.post("/login",async(req,res)=>{
    const {email,password}=req.body

    try {
        
        const user=await userModel.findOne({email})
        if (!user) {
            return res.status(404).json({message:"error"})
        }

        const checkpass=await bcrypt.compare(password,user.password)

        if (!checkpass) {
            return res.status(404).json({message:"error"})
        }

        const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"1d"})

        res.json({
            role:user.role,
            token

        })

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server error"})
        
    }

})

export default AuthRoutes;



// const AuthRoutes=express.Router()

// AuthRoutes.post("/register",async(req,res)=>{
//   const {username,email,password}=req.body

//   try {
    
//    const user=await userModel.findOne({email})

//    if (user) {
//     return res.status(404).json({message:"user already exist"})
//    }

//    const hashpass=await bcrypt.hash(password,10)

//    user=new userModel({username,email,password:hashpass})

//    await user.save()

//    const token=await jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"1d"})

//    res.json({token,role:user.role})



//   } catch (error) {
//     console.log(error);
//     return res.status(500).json({message:"server error"})
    
//   }


// })



// AuthRoutes.post("/login",async(req,res)=>{
//   const {username,email,password}=req.body

//   try {
    
//     let user=await userModel.findOne({email})

//     if (!user) {
//       return res.status(404).json({message:"error"})
//     }

//    const checkpass=await bcrypt.compare(password,user.password)

    
// if (!checkpass) {
//   return res.status(404).json({message:"error"})
// }

// let token =await jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{"expiresIn":"1d"})

// res.json({token,role:user.role})


//   } catch (error) {
//     console.log(error);
    
//   }




// })