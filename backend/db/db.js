const mongoose = require('mongoose');

const db = async () =>{
    try {
        mongoose.set('strictQuery', false)
        await mongoose.connect(process.env.mongoURI);
        console.log("DB connected");
    } catch (error) {
        console.log('DB connection error');
    }
}

module.exports = {db};