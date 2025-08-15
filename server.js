const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Set up your routes
const adminRoutes = require('./routes/admin');
const studentRoutes = require('./routes/student');

// Connect the routers to the app
app.use('/api/admin', adminRoutes);
app.use('/api/student', studentRoutes);

// Route for the admin page
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// New route to handle the 'admin-login.htm' URL
app.get('/admin-login.htm', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// A new route to redirect '/student' to the correct login page.
app.get('/student', (req, res) => {
    res.redirect('/student-login.html');
});

// Serve the student login page
app.get('/student-login.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/student-login.html'));
});

// Serve the student dashboard page after successful login
app.get('/student-dashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/student-dashboard.html'));
});

// A catch-all route for the homepage, which will be the student login page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'student-login.html'));
});
app.get('/admin-login.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});
// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});