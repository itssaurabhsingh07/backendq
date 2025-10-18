import express from "express";

const app=express()

app.get("/",(req,res)=>{
   res.status(200).json({message:"Hello This Side Saurabh"})
})

const port=process.env.PORT || 3000
app.listen(port,()=>{
    console.log("Your Response")
})