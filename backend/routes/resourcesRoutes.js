const express = require('express');
const Resource = require('../models/Resources');
const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const resources = await Resource.find();
        res.status(200).json(resources);
    } catch (error) {
        res.status(500).json({error});
    }
});

router.get("/:id", async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);
        res.status(200).json(resource);
    } catch (error) {
        res.status(500).json({error});
    }
});

router.post("/", async (req, res) => {
    try {
        const createResource = await Resource.create(req.body)
        res.status(200).json(createResource);
    } catch (error) {
        res.status(500).json({error});
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updateResource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updateResource);
    } catch (error) {
        res.status(500).json({error})
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleteResource = await Resource.findByIdAndDelete(req.params.id);
        res.status(200).json(deleteResource);
    } catch (error) {
        res.status(500).json({error})
    }
})

module.exports = router;
