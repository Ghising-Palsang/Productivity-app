import http from "http";
import app from "./src/config/express.config.js";

const httpServer = http.createServer(app);

const host = "localhost";
const port = 9007;

httpServer.listen(port, host, () => {
    console.log(` ----------- Server Connected ------------`)
})  
