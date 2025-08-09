const express = require('express');
const { getAll, create } = require('../controllers/categoryController');
const auth = require ('../middleware/auth.middleware');
const router = express.Router();


router.get ('/',getAll);

router.post ('/',auth, create);

module.exports = router;
