
var Item = require('../models/Item.js');

exports.getItems = async function(req, res) {
    try {
        var filter = {};

        if (req.query.type) {
            filter.type = req.query.type;
        }

        if (req.query.search) {
            filter.$or = [
                { title: { $regex: req.query.search, $options: 'i' } },
                { description: { $regex: req.query.search, $options: 'i' } }
            ];
        }

        var items = await Item.find(filter).populate('reportedBy', 'name').sort({ date: -1 });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createItem = async function(req, res) {
    try {
        var item = await Item.create({
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            type: req.body.type,
            location: req.body.location,
            imageUrl: req.file
                ? `/uploads/${req.file.filename}`
                : '',
            reportedBy: req.user.id
        });

        res.status(201).json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateItem = async function(req, res) {
    try {
        var item = await Item.findOneAndUpdate(
            { _id: req.params.id, reportedBy: req.user.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        res.json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteItem = async function(req, res) {
    try {
        var item = await Item.findOneAndDelete({
            _id: req.params.id,
            reportedBy: req.user.id
        });

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        res.json({ message: 'Item removed' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getItemById = async function(req, res) {
    try {
        var item = await Item.findById(req.params.id)
            .populate('reportedBy', 'name');

        if (!item) {
            return res.status(404).json({
                message: 'Item not found'
            });
        }

        res.json(item);
    } catch (error) {
        res.status(400).json({
            message: 'Invalid item ID'
        });
    }
};