const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Mock student data
const students = [
    { id: 'ENG001', name: 'John Smith', department: 'Computer Engineering', gpa: 3.85 },
    { id: 'ENG002', name: 'Sarah Johnson', department: 'Computer Engineering', gpa: 3.92 },
    { id: 'ENG003', name: 'Mike Chen', department: 'Civil Engineering', gpa: 3.75 },
    { id: 'ENG004', name: 'Emily Davis', department: 'Civil Engineering', gpa: 3.88 },
    { id: 'ENG005', name: 'Alex Rodriguez', department: 'Mechanical Engineering', gpa: 3.65 },
    { id: 'ENG006', name: 'Lisa Park', department: 'Mechanical Engineering', gpa: 3.90 },
    { id: 'ENG007', name: 'Tom Wilson', department: 'Electrical Engineering', gpa: 3.72 },
    { id: 'ENG008', name: 'Jessica Brown', department: 'Electrical Engineering', gpa: 3.81 },
];

// API to get all students with GPA organized by department
app.get('/api/students/gpa', (req, res) => {
    const groupedByDept = {};
    
    students.forEach(student => {
        if (!groupedByDept[student.department]) {
            groupedByDept[student.department] = [];
        }
        groupedByDept[student.department].push({
            id: student.id,
            name: student.name,
            gpa: student.gpa,
        });
    });
    
    res.json(groupedByDept);
});

// API to get individual student GPA by student ID
app.get('/api/students/:id/gpa', (req, res) => {
    const student = students.find(s => s.id === req.params.id);
    
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({
        id: student.id,
        name: student.name,
        department: student.department,
        gpa: student.gpa,
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});