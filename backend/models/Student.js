// models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
     rollNo: {
          type: Number,
          required: true,
          unique: true
     },
     name: {
          type: String,
          required: true
     },
     class: {
          type: String,
          required: true
     },
     marks: {
          type: Number,
          required: true
     }
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student; // ✅ CommonJS export
