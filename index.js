import { server } from './route.js';

const port = 3000;
const hostName = '127.0.0.1';

server.listen(port, hostName, () => {
    console.log(`Server is running on: http://${hostName}:${port}`)
})
