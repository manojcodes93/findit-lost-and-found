
var express = require('express');
var router = express.Router();
var claimController = require('../controllers/claimController.js');
var auth = require('../middleware/auth.js');

router.post('/', auth, claimController.createClaim);
router.get('/received', auth, claimController.getReceivedClaims);
router.get('/my', auth, claimController.getMyClaims);
router.patch('/:id/status', auth, claimController.updateClaimStatus);

module.exports = router;
