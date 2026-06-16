const users = require('./users.model')
const jwt = require('jsonwebtoken')


// create user
exports.createController = async (req,res) => {
    try{
        const {email,password} = req.body
        const newUser = new users({
            email,
            password
        })
        await newUser.save()
        res.status(200).json(newUser)
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Failed to create user",
            error: error.message,
        })
    }
}

//login
exports.loginController = async(req,res)=>{
    try{
        const {email,password} = req.body
        const user = await users.findOne({email,password})
        if(!user){
            return res.status(401).json({
                success: false,
                message: "Incorrect Email or Password, Please try again",
            })
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'})
        res.status(200).json({id: user._id,token: token})
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Failed to login",
            error: error.message,
        })
    }
}

//  get all users
exports.getAllUsersController = async(req,res) => {
    try{
        const allUsers = await users.find()
        res.status(200).json(allUsers)
    }catch(error){
        res.status(500).json({
            success: false,
            message: "Failed to get all users",
            error: error.message,
        })
    }
}