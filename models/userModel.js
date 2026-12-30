const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true,
        minLength: 5
    },

    password: {
        type: String,
        required:true,
        select: false,
        trim: true,
    },

    forgetPassword: {
        type: Number,
        select: false
    }

}, {
    timestamps: true
})

module.exports = mongoose.model('User', userSchema)