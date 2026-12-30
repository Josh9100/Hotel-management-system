require('dotenv').config()

//console.log('JWT_SECRET loaded:', Boolean(process.env.JWT_SECRET));

const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])


const express = require('express')
const mongoose = require('mongoose')

const authRouter = require('./routers/authRouter.js')

const app = express()
app.use(express.json())

app.use('/api', authRouter)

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
 */