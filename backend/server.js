const http = require("http");
const app = require("./src/app");
const {initializingSocket} = require('./src/sockets/socket')
const port = process.env.PORT || 3000;
const server = http.createServer(app);

initializingSocket(server)

server.listen(port, () => {
  console.log(`🚀 Server listening on port ${port}`);
});