const mongoose = require('mongoose');

//  Define schema(rules to follow while adding data to the collection)
const studentSchema = new mongoose.Schema({
    name: {
        type: String, required: true
    },
    age: {
        type: Number, required: true
    },
    email: {
        type: String, required: true, unique: true
    },
    date: {
        type: Date, default: Date.now
    }
}, { timestamps: true });

//  Create model(representation of the collection)
const Student = mongoose.model('Students', studentSchema);

module.exports = Student;