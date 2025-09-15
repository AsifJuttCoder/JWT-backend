import  {User}  from '../Models/UserSchema.js';
import { Sign}  from '../Utlis/Jwt.js';
import mongoose from 'mongoose';
import jwt from "jsonwebtoken";

export const SignUp=async(req,res)=>{
  const {Name,Email}=req.body;
  
    try{
const newUser= new User({Name,Email,})
await newUser.save();
  const token = Sign({ Name,Email });
res.status(200).json({
        message: "User received successfully!",
        token:token,
});
    }
    catch(error){
res.status(500).json("some went wrong");
    }


 };
