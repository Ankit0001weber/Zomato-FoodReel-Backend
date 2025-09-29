const foodPartnerModel = require("../Model/foodpartner.model")
const jwt = require("jsonwebtoken")
const userModel =  require("../Model/user.model")
async  function authFoodPartnerMiddleware(req,res,next){
    const token = req.cookies.token
    if(!token){
        return res.status(400).json({
            message: "Please login first"
        })
    }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const foodPartner = await foodPartnerModel.findById(decoded.id)
        req.foodPartner = foodPartner;
        next()
    } catch (error) {
        return res.status(401).json({
            message:"json invalid token"
        })
    }
}
async function authUserMiddleware(req,res,next){
    const token = req.cookies.token
    if(!token){
        return  res.status(401).json({
            message:"please login first"
        })
    }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.id)
        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({
            message:"json invalid token"
        })
    }
}
module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
}