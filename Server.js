const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


app.post('/data', (req, res) => {
    console.log("Received JSON from ESP32:", req.body);
    res.json({ status: "success", received: req.body });
});


app.get('/', (req, res) => {
    res.send("ESP32 backend server is running!");
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});