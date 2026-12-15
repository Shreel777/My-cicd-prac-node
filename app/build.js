const fs = require('fs');

if (!fs.existsSync('server.js')) {
    console.error('Build failed: server.js not found');
    process.exit(1);
}

console.log('Node.js application build successful');
