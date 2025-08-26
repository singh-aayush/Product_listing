require('dotenv').config();
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')

const app = express();

const userAuth = require('./src/routes/auth')
const productroute = require('./src/routes/product')

// const originPath = process.env.frontend_origin || "http://localhost:3838"

app.use(morgan('dev'));
app.use(express.json())

app.use(cors())

app.use('/api/auth', userAuth);
app.use('/api/product', productroute)

app.get('/', (req, res)=>{
    res.send("The server is ready.")
})

module.exports = app;