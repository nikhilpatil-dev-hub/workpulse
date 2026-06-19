import express from 'express'; 
import cors from 'cors'; 
import morgan from 'morgan'; 
import helmet from 'helmet'; 
import {secretKeys} from './src/config/env/env.js';


const app  = express(); 

app.use(express.json()); 
app.use(cors()); 
app.use(helmet()); 
app.use(morgan("dev")); 
app.get('/',(req,res)=>{ 
    // res.json({msg:"Hello Routes"}); 
    res.status(200).json({success:true, message:"API Routes running successfully"})
})

app.listen(secretKeys.port,()=>{
    console.log("Server is Running on PORT: " + secretKeys.port,); 
}); 
