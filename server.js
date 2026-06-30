import express from 'express'

import database from './routes/db.js'

import cookieParser from 'cookie-parser'

import dotenv from 'dotenv'


import cors from 'cors'
import  hireme  from './routes/hireme.routes.js'

const app = express()
dotenv.config();
app.use(cookieParser());
database();

app.use(cors({
    origin: "http://127.0.0.1:5501",
    credentials: true
}));
app.use(express.json())

app.get("/" , (req,res)=>{
    res.sed("This is the home page")
})

app.use("/hireme", hireme)

app.listen(process.env.port , ()=>{
    console.log(`Running on ${process.env.port}`)
});