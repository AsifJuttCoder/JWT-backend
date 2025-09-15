import { User } from "../Models/UserSchema.js";
import { Sign } from "../Utlis/Jwt.js";
// import { VerifyJWT } from "../Utlis/Jwt.js";
export const Login = async (req, res) => {
  try {
    const { Name, Email } = req.body;
    const userInfo = await User.findOne({ Name: Name, Email: Email });

    //   if(!userInfo){
    //     return res.status(401).json({message:false});
    //   }

    const token = Sign({ Name: Name, Email: Email });
    return res
      .status(200)
      .json({ message: "Login Successfully", token: token });
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
};
