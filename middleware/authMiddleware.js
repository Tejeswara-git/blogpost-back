const JWT = require('jsonwebtoken')

const authmiddleware = (req,res,next)=>{
   
    const authorize = req.headers.authorization
    if(!authorize || !authorize.toLowerCase().startsWith("bearer ")){
        return res.status(400).json('no token provided')
    }

    const token = authorize.split(" ")[1]

     try {
        
          const decoded = JWT.verify(token,process.env.SECRET_KEY)
    
          req.user = decoded
     
         next()
      } catch (error) {
         console.log(error)
         res.status(400).json('invalid token')
      }

}

module.exports = authmiddleware