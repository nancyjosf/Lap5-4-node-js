import mongoose from "mongoose";

export const dbConnection=mongoose.connect("mongodb://127.0.0.1:27017/User_app")
.then(()=>{
    console.log("Database conected")
})
.catch((err)=>{
    console.log(err)
})