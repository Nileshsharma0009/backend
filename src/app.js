const express = require('express');

const app = express(); 

app.use("/test",(req ,res)=>{
    res.send("yes its working")
})
app.use("/v",(req ,res)=>{
    res.send("i love pizza ")
})
app.use("/n",(req ,res)=>{
    res.send("i am in love namaste node ")
})
app.use("/",(req ,res)=>{
    res.send("i love mango  ")
})

app.listen(3000,()=>{  /// we pass a call back function 
    console.log("server is running");
});// to listen request   3000 is port 

 