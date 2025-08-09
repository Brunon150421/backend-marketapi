const express = require('express');
const { getAll, create } = require('../controllers/orderController');
const auth = require ('../middleware/auth.middleware');
const router = express.Router();


router.get ('/', auth , getAll);

router.post ('/', auth , create);

module.exports = router;
