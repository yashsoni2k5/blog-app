const mongoose = require('mongoose');
const dotenv = require('dotenv')
dotenv.config();

function connectDB(){
    mongoose.connect("mongodb://127.0.0.1:27017/blogApp")
    .then(()=>{
        console.log("DB connected")
    })
    .catch((err)=>{
        console.log(err)
    })
}
module.exports = connectDB