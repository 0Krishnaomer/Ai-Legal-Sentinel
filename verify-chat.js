const http = require('http');

function checkChatZeroDep() {
    console.log("Testing http://localhost:3000/api/chat (no-deps)...");

    // Minimal JSON body
    const data = JSON.stringify({
        messages: [{ role: 'user', content: 'test' }]
    });

    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/api/chat',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(data)
        }
    };

    const req = http.request(options, (res) => {
        console.log(`Status: ${res.statusCode} ${res.statusMessage}`);

        let body = '';
        res.on('data', (chunk) => body += chunk);
        res.on('end', () => {
            if (res.statusCode >= 200 && res.statusCode < 300) {
                console.log("Success! API is reachable.");
                console.log("Response Preview:", body.substring(0, 200));
            } else {
                console.error("Error Response:", body);
            }
        });
    });

    req.on('error', (error) => {
        console.error("Connection Error:", error.message);
        if (error.code === 'ECONNREFUSED') {
            console.error("Make sure the server is running on port 3000 (npm run dev).");
        }
    });

    req.write(data);
    req.end();
}

checkChatZeroDep();