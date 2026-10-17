import http from 'http';
import controller from './controllers/controller.js';

export const server = http.createServer((req, res) => {

    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'plain/text',
        })
        res.end('Hello world')
    } else {
        controller[req.method]({ req, res });
    }
});


