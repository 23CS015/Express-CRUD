const mongoose = require('mongoose')

const StudentSchema = new mongoose.Schema({
    sname : String,
    sage : Number,
    semail : String
})

var StudentModel = mongoose.model('Student', StudentSchema)

module.exports = StudentModel;