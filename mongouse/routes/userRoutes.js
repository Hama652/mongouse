const User = require("../models/userSchema");
const express = require('express');
const router = express.Router();



router.post("/register", async (req, res) => {
    try {
        const newUser = new User(req.body)
        await newUser.save()
        res.status(201).json({msg:"user created successfully", newUser})
    }
    catch (err) {
        res.status(500).json({msg: err.message})
    }
})
router.get("/users", async (req, res) => {
    try { 
        const findUser = await User.find()
        res.status(200).json({msg:"users found successfully", findUser})
    }
    catch (err) {
        res.status(500).json({msg: err.message})
    }
})

router.get("/users/:id", async (req, res) => {
    try {
        const findUser = await User.findById(req.params.id)
        if(!findUser) return res.status(404).json({msg:"user not found"})
        res.status(200).json({msg:"user found successfully", findUser})
    }
    catch (err) {
        res.status(500).json({msg: err.message})
    }
})


router.get("/users/:name", async (req, res) => {
    try {
        const findUser = await User.findOne({ name: req.params.name })
        if(!findUser) return res.status(404).json({msg:"user not found"})
        res.status(200).json({msg:"user found successfully", findUser})
    }
    catch (err) {
        res.status(500).json({msg: err.message})
    }





})

module.exports = router;