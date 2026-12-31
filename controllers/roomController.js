const Room = require('../models/roomModel.js')

const roomPrices = {
    Single: 30000,
    Double: 45000,
    Twin: 50000,
    Deluxe: 70000,
    Suite: 120000,
    Presidential: 200000
}

exports.createRoom = async (req, res) => { 
        try{

            const { name, roomNumber, roomType, description } = req.body

            if(!name) {
                res.status(400).json({
                    message: 'name is requireed'
                })
            }

        if(!roomNumber){
            res.status(400).json({
                message: 'roomNumber is required'
            })
        }

            
            if(!roomType) {
                res.status(400).json({
                    message: 'roomType is requireed'
                })
            }
        
            
            if(!description) {
                res.status(400).json({
                    message: 'describe how you want your room will be'
                })
            }

            const room = await Room.create({
                name, roomNumber, roomType,
                price: roomPrices[roomType], description, createdBy: req.user.id
            })
                return res.status(201).json({
                    message: 'Room created succesfully',
                    room
                })

        } catch(err) {
            res.status(500).json({
                message: err.message
            })
            
        }


} 