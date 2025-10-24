import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import chatbotroutes from "./routes/chatbot.route.js"
const app=express();
dotenv.config();
const port=process.env.port||4001;
app.use(express.json());
app.use(cors());
//database connectivity

mongoose.connect(process.env.MongoUri)
try {
    console.log("Database Connected")
} catch (error) {
    console.log("error to connect database");
}

app.use("/bot/v1/", chatbotroutes)

// app.get("/", (req, res)=>{
//     res.send("my name is ashok")
// })

app.listen(port, ()=>{
    console.log(`app is listining in port ${port}`);
})