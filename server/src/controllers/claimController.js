
var Claim = require('../models/Claim.js');
var Item = require('../models/Item.js');

// Submit a contact request
exports.createClaim = async function(req, res) {
    try {
        var { itemId, phone, email, location } = req.body;

        if (!itemId || !phone || !email || !location) {
            return res.status(400).json({
                message: 'All contact fields are required'
            });
        }

        var item = await Item.findById(itemId);

        if (!item) {
            return res.status(404).json({
                message: 'Item not found'
            });
        }

        if (item.reportedBy.toString() === req.user.id) {
            return res.status(400).json({
                message: 'You cannot submit a request for your own item'
            });
        }

        var claim = await Claim.create({
            item: item._id,
            user: req.user.id,
            phone,
            email,
            location
        });

        res.status(201).json({
            message: 'Contact request submitted successfully',
            claim
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Requests received by the logged-in user
exports.getReceivedClaims = async function(req, res) {
    try {
        var items = await Item.find({
            reportedBy: req.user.id
        }).select('_id');

        var itemIds = items.map(function(item) {
            return item._id;
        });

        var claims = await Claim.find({
            item: { $in: itemIds }
        })
        .populate('item', 'title type location')
        .populate('user', 'name')
        .sort({ date: -1 });

        res.json(claims);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Requests submitted by the logged-in user
exports.getMyClaims = async function(req, res) {
    try {
        var claims = await Claim.find({
            user: req.user.id
        })
        .populate('item', 'title type location')
        .sort({ date: -1 });

        res.json(claims);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Accept or reject a request
exports.updateClaimStatus = async function(req, res) {
    try {
        if (!['accepted', 'rejected'].includes(req.body.status)) {
            return res.status(400).json({
                message: 'Invalid request status'
            });
        }

        var claim = await Claim.findById(req.params.id);

        if (!claim) {
            return res.status(404).json({
                message: 'Request not found'
            });
        }

        var item = await Item.findOne({
            _id: claim.item,
            reportedBy: req.user.id
        });

        if (!item) {
            return res.status(403).json({
                message: 'You cannot update this request'
            });
        }

        claim.status = req.body.status;
        await claim.save();

        res.json(claim);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
