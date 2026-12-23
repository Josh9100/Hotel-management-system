require('dotenv').config()

const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])


const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())


mongoose.connect(process.env.mongo_uri).then(() =>  {
    console.log("Database connected")
}).catch((error) => {
    console.log(error)
})

app.get('/', (req, res ) => {
    res.json({messag: 'Hello mutuals'})
}) 


 app.listen(process.env.PORT,() => {
    console.log('No issues we free to go on')
}) 
 
/* 
PORT = 8000
mongo_uri=mongodb+srv://<AUTH-DATABSE>:<VICTORIA49.>@cluster0.voftg.mongodb.net/ */