const express = require('express')
const app = express()
const dotenv = require('dotenv')
dotenv.config()
const PORT = process.env.PORT || 5000
const cors = require('cors')
const userroute = require('./routes/UserRoute')
const postroute = require('./routes/Postroute')

const connectDB = require('./config/db')

const dns = require('node:dns/promises');
dns.setServers(['8.8.8.8', '8.8.4.4']);

connectDB()
app.use(cors())
app.use(express.json())
app.use('/api/user',userroute)
app.use('/api/post',postroute)

app.listen(PORT, ()=>{
    console.log(`server running at ${PORT}`)
})