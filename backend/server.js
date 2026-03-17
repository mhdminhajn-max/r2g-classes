const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware (Allows your website to talk to this server)
app.use(cors());
app.use(express.json());

// Location of your database file
const DATA_FILE = path.join(__dirname, 'students.json');

// --- ROUTE 1: SAVE DATA (For index.html) ---
app.post('/enroll', (req, res) => {
    const newStudent = req.body;
    console.log("Received new student:", newStudent);

    // 1. Read the existing file
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            // If file doesn't exist, start with empty list
            return saveStudent([newStudent], res);
        }

        // 2. Add the new student to the list
        let students = [];
        try {
            students = JSON.parse(data);
        } catch (e) {
            students = [];
        }
        students.push(newStudent);

        // 3. Save the list back to the file
        saveStudent(students, res);
    });
});

function saveStudent(students, res) {
    fs.writeFile(DATA_FILE, JSON.stringify(students, null, 2), (err) => {
        if (err) {
            console.error("Error saving file:", err);
            return res.status(500).send('Error saving');
        }
        res.send({ message: 'Saved successfully!' });
    });
}

// --- ROUTE 2: SEND DATA (For admin.html) ---
app.get('/get-students', (req, res) => {
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.send([]); // Send empty list if file error
        }
        res.send(JSON.parse(data));
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running! details here: http://localhost:${PORT}`);
});