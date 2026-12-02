var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var albumSchema = new Schema({
  name: String,
  year: String,
  cover: String
}, { _id: false });

var songSchema = new Schema({
  name: String,
  duration: String,
  url: String
}, { _id: false });

var bandSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  desc: String,
  genre: String,
  theme: String,
  albums: [albumSchema],
  songs: [songSchema],
  created: {
    type: Date,
    default: Date.now
  }
});

module.exports.Band = mongoose.model('Band', bandSchema);
