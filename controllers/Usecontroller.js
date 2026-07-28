const User= require('../models/User')
const bcrypt = require('bcrypt')
const JWT = require('jsonwebtoken')

const registeruser = async (req, res)=>{
    try {
        const {username,email,password} = req.body
        const useremail = await User.findOne({email})
        if(useremail){
            console.log('user already exists')
            return res.status(400).json('user already exists')
        }
        const hashedpassword = await bcrypt.hash(password,10)
      const newuser = new User({
        username,
        email,
        password: hashedpassword
      })
      await newuser.save()
      const userWithoutPassword = newuser.toObject()
      delete userWithoutPassword.password
      res.status(201).json({message: 'user registered successfully', user: userWithoutPassword})
    } catch (error) {
        console.error(error)
        res.status(500).json('internal server error')
    }
}

const loginuser = async (req, res)=>{
    try {
        const {email, password} = req.body
        const user = await User.findOne({email})
        if(!user || !(await bcrypt.compare(password,user.password))){
            return res.status(400).json("invalid credentials")
        }
      const token =   JWT.sign(( 
{
    id: user._id,
    username : user.username
}
        ), process.env.SECRET_KEY, {
            expiresIn : "7d"
        })

        const userWithoutPassword = user.toObject()
        delete userWithoutPassword.password
        res.status(200).json({message: 'user logged in', user: userWithoutPassword, token})

    } catch (error) {
        console.log(error)
        res.status(500).json('internal server error')
        
    }
}


module.exports = {registeruser, loginuser}
