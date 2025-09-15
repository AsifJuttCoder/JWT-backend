
// import { VerifyJWT } from "../Utlis/Jwt.js";
// export const Verify=async(req,res)=>{
//     try{
// const token=req.headers['authorization'].split('Bearer')[1];
// const user=VerifyJWT(token);
// if(!user){
//     return res.status(400).json({login:false,Message:"Login Expired"});
// }
// res.status(200).json({login:true,Message:"Login Successfully"})
//     }
//     catch(error){
// res.status(500).json({error:"Internal Server error"})
//     }
// }
