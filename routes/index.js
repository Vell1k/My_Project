var express = require('express');
var router = express.Router();
var Band = require('../models/band').Band;

router.get('/', async function(req, res, next) {
  var bands = await Band.find({}, { _id: 0, title: 1, nick: 1, genre: 1, avatar: 1, songs: 1 });
  req.session.greeting = 'Hi!!!';
  res.render('index', { title: 'ROCK - Легенды рока', bands: bands, counter: req.session.counter });
});

router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход' });
});

router.post('/logreg', function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;
  console.log(username, password.length);
  res.redirect('/');
});

module.exports = router;
