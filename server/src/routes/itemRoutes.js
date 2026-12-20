
var express = require('express');
var router = express.Router();

var itemController = require('../controllers/itemController.js');
var auth = require('../middleware/auth.js');
var upload = require('../middleware/upload.js');

router.get('/', itemController.getItems);
router.post('/', auth, upload.single('image'), itemController.createItem);
router.put('/:id', auth, itemController.updateItem);
router.delete('/:id', auth, itemController.deleteItem);
router.get('/:id', itemController.getItemById);

module.exports = router;
