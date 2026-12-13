
const http = require('http');

function createServer() {
    return http.createServer((req, res) => {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Welcome to My DevOps Project!</h1>
            <p>My CI/CD Pipeline is Working!</p>
        `);
    });
}

if (require.main === module) {
    const server = createServer();

    server.listen(3000, () => {
        console.log('Server running on port 3000');
    });
}

module.exports = { createServer };

