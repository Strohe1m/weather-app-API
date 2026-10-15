import http from 'http';
import controller from './controllers/controller.js';

export const server = http.createServer((req, res) => {
    controller[req.method]({ req, res });
});


