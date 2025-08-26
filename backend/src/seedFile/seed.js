require('dotenv').config();
const connectDB = require('../config/db');
const User = require('d:/myWork/My git/Admin-Dashboard/backend/src/models/User');

// const url = process.env.mongo_url;

async function seed() {
    try {
    //    await connectDB(url);

const userEmail = 'admin@test.com'
const userpass = 'admin@123'

const admin = new User({
    name: 'Admin',
    email: userEmail,
    password: userpass
}) 
await admin.save();
    } catch (error) {
        console.log('There is something error in connecting the Db', error)
    }
}

module.exports = seed;