const foodModel = require("../Model/Food.model")
const storageService = require('../services/storage.service')
const { v4: uuid } = require("uuid");
async function createFood(req, res) {
    console.log("foodPartner:", req.foodPartner);
    console.log("body:", req.body);
    console.log("file:", req.file);

    if (!req.foodPartner || !req.foodPartner._id) {
        return res.status(400).json({ error: "Missing or invalid foodPartner data" });
    }

    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    });

    res.status(201).json({
        message: "Food created successfully",
        food: foodItem
    });
}
async function getFoodItems(req,res) {
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message:"Food items fetched succesfully"
    })
}
module.exports = {
    createFood,
    getFoodItems
}

