import jwt from "jsonwebtoken"
import { configDotenv } from "dotenv";


configDotenv()

const authMiddleware=(req,res,next)=>{
    const authHeader=req.headers.authorization

    if (!authHeader) {
        return res.status(404).json({message:"No Token Provided"})
    }

    let token=authHeader.split(" ")[1]

    try {
        const decode= jwt.verify(token,process.env.JWT_SECRET)
        req.user=decode
        next()
    } catch (error) {
        console.log(error);
        return res.status(404).json({message:"token invailid"})
        
    }

}

export default authMiddleware