// steps for authentication using JWT in NodeJS

// step1: import necessary modeule
import express from 'express'
import jwt from 'jsonwebtoken'

const app = express();
// setp2: secret key to sign the jwt
const SECRET_KEY = "your_secret_key"

app.use(express.json());
// step3: simulated user database

const fakeuser = {
    id:1,
    username:"user",
    password:"1234"
}
// step4: login route - returns jwt if credentitals are valid

app.post('/login',(req,res)=>{
    const {username,password} = req.body;
    if(username === null || password === null) {
        res.status(404).send({success:false,message:"user not found"});
    }
    // step5: validate user
    if(username === fakeuser.username && password === fakeuser.password){
        // step6: create token payload
        const payload = {id:fakeuser.id,username:fakeuser.username};
        // step7: sing and return token (with expires in __)
        const token = jwt.sign(payload,SECRET_KEY,{expiresIn:'1h'});
        res.status(200).send({success:true,token:token})
    }else{
        res.status(201).send({success:false,message:"Invalid credentials"})
    }
})
// step8: middleware to verify jwt

const verifyToken = (req,res,next)=>{
    // step9: get token from authorization headers: "Bearer <token>"
    const brearerHeader = req.headers['authorization'];
    if(typeof brearerHeader !== undefined){
    console.log(brearerHeader.split(' '))
        
        // step10: verify token
        jwt.verify(token,SECRET_KEY,(err,decode)=>{
            if(err){
                return res.status(201).send({success:false,message:'invalid token'})
            }else{
                // step11: attach user info to request
                req.user = decode;
                next();
            }
        })
    }
    else res.status(403).send({success:false,message:"token not provided"});
}
// step12: Protected route - requires valid jwt

app.get('/',verifyToken,(req,res)=>{
    res.json({
        message:"Access granted to protected route",
        user: req.user
    })
})
// step13: start server
app.listen(3000,()=>{
    console.log("severr is running in port ",3000);
})