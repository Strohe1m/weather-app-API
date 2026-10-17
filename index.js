import { server } from './route.js';

const PORT = process.env.PORT || 3000;

server.listen(PORT, hostName, () => {
    console.log(`Server is running on: http://${hostName}:${PORT}`)
})
