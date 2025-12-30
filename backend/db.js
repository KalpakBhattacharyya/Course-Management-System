const monngoose = require('mongoose');

const connectDB = async() => {
    try{
        await monngoose.connect(process.env.MONGO_URI||'mongodb://localhost:27017/courseDB');
        console.log(`MongoDB connected: ${monngoose.connection.host}`);
    } catch(error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;