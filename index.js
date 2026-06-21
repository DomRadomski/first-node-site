import http from 'node:http';
import fs from 'node:fs/promises';

const pages = ["/about", "/contact"]

async function getPage(page) {
    try {
        const data = await fs.readFile(`.${page}.html`, { encoding: 'utf8' });
        return data;
    } catch (err) {
        console.error(err);
    }
}

const server = http.createServer()

// Listen to the request event
server.on('request', async (req, res) => {
    const url = req.url;
    if (url === '/') {
        const html = await getPage('/index');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    }
    else if(pages.includes(url)) {
        const html = await getPage(url);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    } else {
        const html = await getPage('/not-found');
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(html);
    }
});

server.listen(8000);
