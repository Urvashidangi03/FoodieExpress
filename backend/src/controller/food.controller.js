const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const LikeModel = require('../models/food.model')
const saveModel = require('../models/save.model')
const { v4: uuid } = require('uuid');

async function createFood(req, res) {
    console.log(req.foodPartner)

    console.log(req.body)
    console.log(req.file)

    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid())
    
    const foodItem = await foodModel.create({
        name: req.body.name,
        desciption: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    })
    
    res.status(201).json({
        message: "food item created successfully",
        food: foodItem
    })
}

async function getAllFoodItems(req, res) {
    const foodItems = await foodModel.find({});
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems: foodItems
    });
}

async function likeFood(req,res){
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await LikeModel.findOne({
        user: req.user._id,
        food: foodId
    })

    if(isAlreadyLiked){
        await LikeModel.deleteOne({
            user: req.user._id,
            food: foodId
        })
        return res.status(200).json({
            message: "Food unliked successfully"
        })
    }

    await foodModel.findByIdAndUpdate(foodId,{
        $inc: {likeCount: -1}
    })

    const like = await LikeModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId,{
        $inc: {likeCount: 1}
    })

    res.status(201).json({
        message: "Food liked successfully",
        like
    })
}

async function saveFood(req,res){
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId    
    })

    if(isAlreadySaved){
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId,{
            $inc: {savesCount: -1}
        })

        return res.status(200).json({
            message: "Food unsaved successfully"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId,{
        $inc: {savesCount: 1}
    })
    res.status(201).json({
        message: "Food saved successfully",
        save
    })
}

module.exports = {
    createFood,
    getAllFoodItems,
    likeFood,
    saveFood
}