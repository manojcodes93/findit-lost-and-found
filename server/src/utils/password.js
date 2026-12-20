var bcrypt = require('bcryptjs');

exports.hashPassword = async function(password) {
    var salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
};

exports.comparePassword = function(candidate, hash) {
    return bcrypt.compare(candidate, hash);
};