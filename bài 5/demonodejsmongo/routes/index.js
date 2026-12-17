var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Bài 5 – Ứng dụng MongoDB' });
});

module.exports = router;
