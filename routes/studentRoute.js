const express = require('express');
const router = express.Router();
const Student = require('../models/Students');  // Import the Student model


// CRUD Operations
//  Get all Students(fetch all students)-READ
router.get('/', async (req, res) => {
    try {
        const students = await Student.find(); // Fetch all students from the database
        res.json(students); // Send the list of students as JSON response to the client(frontend)
    }   catch (error) { 
        res.status(500).json({ message: error.message });   
    }
})

//  Create a new Student(add a new student)-CREATE
router.post('/', async (req, res) => {
    const { name, age, email } = req.body; // Extract student details from the request body
    const newStudent = new Student({ name, age, email }); // Create a new Student instance  
    try {
        const savedStudent = await newStudent.save();   // Save the new student to the database
        res.status(201).json(savedStudent); // Send the saved student as JSON response to the client(frontend)
    } catch (error) {
        res.status(400).json({ message: error.message });  // Bad request(client error) 
    }   
});

//  Update Student by ID(fetch a student by id)-UPDATE
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, age, email } = req.body; // Extract updated student details from the request body
    try {
        const updatedStudent = await Student.findByIdAndUpdate(id, { name, age, email }, { new: true }); // Find student by ID and update details
        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' }); // If student not found, send 404 response
        } 
        res.json(updatedStudent); // Send the updated student as JSON response to the client(frontend)
    } catch (error) {
        res.status(400).json({ message: error.message });  // Bad request(client error) 
    }     
});

//  Delete Student by ID(delete a student by id)-DELETE
router.delete('/:id', async (req, res) => {
    const { id } = req.params;  
    try {
        const deletedStudent = await Student.findByIdAndDelete(id); // Find student by ID and delete
        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' }); // If student not found, send 404 response
        }       
        res.json({ message: 'Student deleted successfully' }); // Send success message as JSON response to the client(frontend)
    } catch (error) {
        res.status(500).json({ message: error.message }); // Internal server error
    }               
});

module.exports = router;