// server.js
const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

// Middleware to parse form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Endpoint to receive the video
app.post('/upload', (req, res) => {
    const file = req.body.video;
    if (!file) {
        return res.status(400).send('No video data received');
    }

    // Save the video file
    fs.writeFile('video.webm', file.data, (err) => {
        if (err) {
            console.error('Error saving file:', err);
            return res.status(500).send('Error saving file');
        }
        res.send('File saved');
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
