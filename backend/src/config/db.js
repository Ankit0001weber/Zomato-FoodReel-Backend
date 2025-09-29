const mongoose = require('mongoose')

function connectDB(){
    mongoose.connect(process.env.MONODB_URI)
    .then(()=>{
        console.log("MongoDB connected"); 
    })
    .catch((err)=>{
        console.log("Mongodb connection error:",err);
        
    })
}

module.exports =  connectDB