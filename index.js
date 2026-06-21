import http from 'node:http';


const pages = ["/about", "/contact"]

// Create a local server to receive data from
const server = http.createServer();

// Listen to the request event
server.on('request', (req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            data: `Displaying /index`,
            url: req.url,
        }))
    }
    else if(pages.includes(req.url)) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            data: `Displaying ${req.url}`,
            url: req.url,
        }))
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            data: `Could not find page`,
            url: req.url,
        }))
    }
});

server.listen(8000);
