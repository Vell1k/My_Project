var express = require('express');
var router = express.Router();
var Band = require('../models/band').Band;
var User = require('../models/user').User;

router.get('/', async function(req, res, next) {
  var bands = await Band.find({}, { _id: 0, title: 1, nick: 1, genre: 1, avatar: 1, songs: 1 });
  req.session.greeting = 'Hi!!!';
  res.render('index', { title: 'ROCK - Легенды рока', bands: bands, counter: req.session.counter });
});

router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход', error: null });
});

router.post('/logreg', async function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;
  var users = await User.find({ username: username });
  if (!users.length) {
    var user = new User({ username: username, password: password });
    await user.save();
    req.session.user_id = user._id;
    res.redirect('/');
  } else {
    var foundUser = users[0];
    if (foundUser.checkPassword(password)) {
      req.session.user_id = foundUser._id;
      res.redirect('/');
    } else {
      res.render('logreg', { title: 'Вход', error: 'Пароль не верный' });
    }
  }
});

router.post('/logout', function(req, res, next) {
  req.session.destroy(function() {
    res.redirect('/');
  });
});

module.exports = router;
