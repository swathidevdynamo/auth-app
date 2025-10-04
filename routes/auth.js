import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/user.js';
import { body, validationResult } from 'express-validator';
dotenv.config();
const router = express.Router();


//Validation middleware
const validateAuth = [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters'),
]

//POST /register

router.post('/register', validateAuth, async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});

    const { firstname, lastname, email, password } = req.body;

    try{
        const exists = await User.findOne({ where : {email}});
        if(exists) return res.status(400).json({message: 'User already exists'});

        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({firstname, lastname, email, password: hashed });

        res.status(201).json({message: 'User registered', userId: user.id});
    }catch(error){
        res.status(500).json({error: error.message})

    }
})

//POST /login
router.post('/login',validateAuth, async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
    
    const { email, password } = req.body;
    try{
        const user = await User.findOne({where : {email}});
        if(!user) return res.status(400).json({message: 'Invalid email or password'});

        const valid = await bcrypt.compare(password, user.password);
        if(!valid) return res.status(400).json({message: 'Invalid email or password'})
        
        const token = jwt.sign({userId: user.id}, process.env.JWT_SECRET, {expiresIn: '1h'});

        res.json({token});
    }catch(error){
        res.status(500).json({error: error.message})
    }
})

export default router;