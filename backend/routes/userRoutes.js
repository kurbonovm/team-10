const express = require('express');
const User = require('../models/users');
const bcrypt = require("bcrypt");
const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({error});
    }
});

router.post("/login", async (req, res) => {
    try {
        const user = await User.findOne({
            username: req.body.username,
            password: req.body.password
        });
        console.log(user, 'hitting');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({error});
    }
});

router.post("/signup", async (req, res) => {
    try {
        const user = {
            username: req.body.username,
            password: req.body.password,
            email: req.body.email
        };
        const createUser = await User.create(user);
        console.log(createUser, 'hitting');
        res.status(200).json(createUser);
    } catch (error) {
        res.status(500).json({error});
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updateUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });

        res.status(200).json(updateUser);
    } catch (error) {
        res.status(500).json({error})
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleteUser = await User.findByIdAndDelete(req.params.id);
    } catch (error) {
        res.status(500).json({error})
    }
})

module.exports = router;
