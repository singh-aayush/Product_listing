require('dotenv').config();
const mongoose = require('mongoose');

const port = process.env.PORT || 7777;

async function connectDb(url) {
    try {
    await mongoose.connect(url)
    console.log('DB is connected successfully');
    
    } catch (error) {
        console.error("There is something error in connecting Db", error)
    }
}

module.exports = connectDb;