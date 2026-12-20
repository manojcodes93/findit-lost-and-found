var User = require('../models/User.js');
var bcrypt = require('../utils/password.js');
var jwt = require('../config/jwt.js');

exports.register = async function(req, res) {
    var _req = req.body,
        name = _req.name,
        email = _req.email,
        password = _req.password;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please fill in all fields' });
    }
    var userExists = await User.findOne({ email: email });
    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }
    var hashedPassword = await bcrypt.hashPassword(password);
    var user = await User.create({ name: name, email: email, password: hashedPassword });
    if (user) {
        res.status(201).json({ _id: user._id, name: user.name, email: user.email, token: jwt.generateToken(user._id) });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

exports.login = async function(req, res) {
    var _req = req.body,
        email = _req.email,
        password = _req.password;
    var user = await User.findOne({ email: email });
    if (user && await bcrypt.comparePassword(password, user.password)) {
        res.json({ _id: user._id, name: user.name, email: user.email, token: jwt.generateToken(user._id) });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

exports.getMe = async function(req, res) {
    try {
        var user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(401).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};