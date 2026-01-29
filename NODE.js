const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/upload', (req, res) => {
    const file = req.body.video;
    fs.writeFile('video.webm', file.data, (err) => {
        if (err) {
            res.status(500).send('Error saving file');
        } else {
            res.send('File saved');
        }
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});