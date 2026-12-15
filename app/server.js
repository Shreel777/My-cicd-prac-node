
const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello! SRE CI/CD Application is Running.');
});

app.get('/health', (req, res) => {
    res.json({
        status: 'UP',
        application: 'Node.js CI/CD App'
    });
});

app.get('/info', (req, res) => {
    res.json({
        message: 'Welcome to DevOps Assessment',
        hostname: require('os').hostname()
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Application running on port ${PORT}`);
    });
}

module.exports = app;

