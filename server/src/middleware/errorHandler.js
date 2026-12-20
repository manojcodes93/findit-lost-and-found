module.exports = function(err, req, res, next) {
    var statusCode = err.statusCode || 500;
    var message = err.message || 'Internal Server Error';
    return res.status(statusCode).json({
        message: message
    });
};