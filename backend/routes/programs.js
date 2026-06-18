const express = require('express');
const router = express.Router();
const { PROGRAMS } = require('../config/programs');

router.get('/', (req, res) => {
  res.json(PROGRAMS);
});

module.exports = router;
