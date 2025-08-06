const express = require('express');
const router=express.Router();
const {body}=require("express-validator");
const captainController = require('../controllers/captain.controller');
const authMiddleware = require('../middlewares/auth.middleware');
router.post('/register',[
    body('fullname.firstname').isString().isLength({min:3}).withMessage('First name must be at least 3 characters long'),
    
    body('email').isEmail().withMessage('Please enter a valid email address'),
    body('password').isLength({min:6}).withMessage('Password must be at least 6 characters long'),
    body('vehicle.color').isString().isLength({min:3}).withMessage('Color must be at least 3 characters long'),
    body('vehicle.plate').isString().withMessage('Plate is required'),  
    body('vehicle.capacity').isNumeric().withMessage('Capacity must be a number greater than 0').isInt({gt:0}).withMessage('Capacity must be greater than 0'),
    body('vehicle.vehicleType').isIn(['car', 'bike', 'auto']).withMessage('Vehicle type must be one of car, bike, or auto'),
],
    captainController.registerCaptain

)

router.post('/login',[
    body('email').isEmail().withMessage('Please enter a valid email address'),
    body('password').isLength({min:6}).withMessage('Password must be at least 6 characters long'),
], captainController.loginCaptain);         

router.get('/profile',authMiddleware.authCaptain, captainController.getCaptainProfile);
router.get('/logout',authMiddleware.authCaptain,captainController.logoutCaptain);


module.exports= router;