
var jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    var token = req.header('Authorization');

    // Support both Bearer and x-auth-token formats
    if (token && token.startsWith('Bearer ')) {
        token = token.split(' ')[1];
    } else if (!token) {
        token = req.header('x-auth-token');
    }

    if (!token) {
        return res.status(401).json({
            message: 'No token, authorization denied'
        });
    }

    try {
        var decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Token is not valid'
        });
    }
};
