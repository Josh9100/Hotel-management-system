const User = require('../models/userModel.js')
const bcrypt = require('bcryptjs')
const JWT = require('jsonwebtoken')

exports.signup = async (req, res) => {
    const{ name, email, password} = req.body 

   /*  if (!name || !email || !password) {
        return //res.status(400).json({
            message: 'All fields are required'
        })
    } */

    if(!name) {
        return res.status(400).json({
            Messgage: 'name is required to signup'
        })
    }
    if (!email) {
        return res.status(400).json({
            Massgage: 'email is required to signup'
        })
    }
    if (!password) {
        return res.status(400).json({
            Message: 'password is require to signup'

        })
    }

  if (password.length < 6)
    return res.status(400).json ({
            Message: 'Password must be atleast 6 characters '
    })
    try {
        const existingUser = await User.findOne({ email })

        if(existingUser) {
            return res.status(409).json({
                message: 'User already exist'
            })
        } 

        const hashedPassword = await bcrypt.hash(password, 10)
         await User.create({
            name,
            email,
            password: hashedPassword
         }) 
         
         return res.status(201).json({
            message: 'Signup successful'
         })


    } catch (err) {
        return res.status(500).json({
            messgage: err.message 
        })
    }
}



exports.login = async (req, res) => {
    const { email, password } = req.body
    if(!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required'
        })
    }
    try {
        const user = await User.findOne({ email}).select('+password')
        if(!user) {
            return res.status(404).json({
                message: 'user not found'
            })
        }
        const isThesame = await bcrypt.compare(password, user.password)

        if(!isThesame) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }


const token = JWT.sign({ id: user._id}, process.env.JWT_SECRET, { expiresIn: '600s'})
return res.status(200).json({
    message: 'Login successful',
    token
});

    } catch (err) {
    return res.status(500).json({
        message: err.message
    });
}
 }

 exports.getUser = async (req, res) => {
    const { id } = req.params

    if (id !== req.user.id) {
    return res.status(403).json({
        message: 'You are not allowed to access this account'
    });
}

    try {
         const user = await User.findById(id)

         if(!user) {
            return res.status(404).json({
                message: 'user not found'
            })
         }
         
         return res.status(200).json({
            user
         })

    }  catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }
 }