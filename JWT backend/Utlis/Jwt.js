import jwt from 'jsonwebtoken'

  export const Sign=(payload)=>{
  try{
       if(!payload){
        throw new Error("payload is required");
    }
    if(!process.env.SECRET_KEY){
        throw new Error("Secret Key Is must");
    }
    const token=jwt.sign(payload,process.env.SECRET_KEY,{
expiresIn:"2m",
    })
    return token;
  }
  catch(error){
console.log(error)
  }
 


}

export const VerifyJWT=(token)=>{
  try{
jwt.verify(token,process.env.SECRET_KEY)
return true;
  }
  catch(error){
    console.log(error);
  }
}