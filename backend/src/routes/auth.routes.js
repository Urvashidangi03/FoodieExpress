const express = require('express');
const authcontroller = require("../controller/auth.controller")

const router = express.Router();

//user auth APIs
router.post('/user/register',authcontroller.registerUser)
router.post('/user/login',authcontroller.loginUser)
router.get('/user/logout',authcontroller.logoutUser)


//food partner auth APIs
router.post('/foodpartner/register',authcontroller.registerFoodPartner)
router.post('/foodpartner/login',authcontroller.loginFoodPartner)
router.get('/foodpartner/logout',authcontroller.logoutFoodPartner)


module.exports = router;