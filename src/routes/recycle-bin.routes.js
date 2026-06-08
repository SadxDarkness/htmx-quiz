const express = require('express');
const router = express.Router();

const recycleBinController = require('../controllers/recycle-bin.controller');

router.get('/browse', recycleBinController.renderFolder);
router.get('/open', recycleBinController.openItem);

module.exports = router;
