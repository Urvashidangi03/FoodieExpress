const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("mongoDB connected");
    })
    .catch((err) => {
        console.log("mongoDB connection error:",err);
    })
}

module.exports = connectDB;