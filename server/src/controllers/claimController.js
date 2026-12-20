
var Claim = require('../models/Claim.js');
var Item = require('../models/Item.js');

// Submit a claim
exports.createClaim = async function(req, res) {
    try {
        var item = await Item.findById(req.body.itemId);

        if (!item) {
            return res.status(404).json({
                message: 'Item not found'
            });
        }

        if (item.type !== 'found') {
            return res.status(400).json({
                message: 'Claims can only be submitted for found items'
            });
        }

        if (item.reportedBy.toString() === req.user.id) {
            return res.status(400).json({
                message: 'You cannot claim your own item'
            });
        }

        var claim = await Claim.create({
            item: item._id,
            user: req.user.id,
            message: req.body.message
        });

        res.status(201).json(claim);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Claims received by the logged-in user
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
        .populate('item', 'title type')
        .populate('user', 'name email')
        .sort({ date: -1 });

        res.json(claims);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Claims submitted by the logged-in user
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

// Accept or reject a claim
exports.updateClaimStatus = async function(req, res) {
    try {
        if (!['accepted', 'rejected'].includes(req.body.status)) {
            return res.status(400).json({
                message: 'Invalid claim status'
            });
        }

        var claim = await Claim.findById(req.params.id);

        if (!claim) {
            return res.status(404).json({
                message: 'Claim not found'
            });
        }

        var item = await Item.findOne({
            _id: claim.item,
            reportedBy: req.user.id
        });

        if (!item) {
            return res.status(403).json({
                message: 'You cannot update this claim'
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
