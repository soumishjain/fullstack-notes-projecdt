const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect(process.env.MONGO_KEY)
    .then(() => {
        console.log("server is connected to db")
    })
}
module.exports=connectToDb