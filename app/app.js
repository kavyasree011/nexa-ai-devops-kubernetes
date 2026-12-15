const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('My DevOps Kubernetes Project is Running!');
});

app.get('/health', (req, res) => {
    res.json({
        status: 'Healthy',
        message: 'Application is working'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
