// const { timeStamp } = require("console");

const mongoose = require('mongoose');

const productList = new mongoose.Schema({
    title:{
        type: String
    },
    author: {
        type: mongoose.Types.ObjectId,
        ref: 'users',
        required: true
    },
    price: {
        type: Number
    },
    location:{
        type: String
    }
    
    },{
    timeStamp: true
})

module.exports = mongoose.model('product', productList)