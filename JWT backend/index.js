import express from 'express';
import dotenv from 'dotenv';

import mongoose from 'mongoose';
import UserRoute from "./Routes/UserRoute.js"
import {connectDb} from "./Utlis/MongoDbConn.js"
import cors from 'cors'
dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());
connectDb();
app.use("/User",UserRoute)





















app.listen(5050,()=>{
    console.log("server is runnning")
});