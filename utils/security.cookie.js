import jwt from "jsonwebtoken";

export  function assignJWTCookie(data, res){
    const token = jwt.sign(data, process.env.JWT_SECRET)

   return res.cookie("security_token", token, {
        httpOnly: true,           
        maxAge: 5 * 60 * 1000  
    })
}
