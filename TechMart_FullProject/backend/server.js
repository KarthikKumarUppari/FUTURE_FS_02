import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
const app = express();
dotenv.config();
connectDB();
app.use(express.json());
app.get('/', (req,res)=>res.send('TechMart API running'));
app.listen(process.env.PORT || 5000, ()=>console.log('Server running...'));