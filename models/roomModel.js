const mongoose = require('mongoose')


const roomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true

    }, roomNumber: {
        type: Number,
        required: true,
        unique: true
    },
    roomType: {
        type: String,
        required: true,
        enum: ['Single', 'Double', 'Deluxe', 'Suite', 'Twin', 'Deluxe', 'Presidential']

    },

    price: {
        type: Number,
        require: true,
        min: 0      
    },

    description:{
        type: String,
        required: true
    }
,
   
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true,

    }

}, {
    timestamps: true,
})
module.exports = mongoose.model('Room', roomSchema)