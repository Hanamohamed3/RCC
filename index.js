import express from 'express';
import http from "http";
import helmet from 'helmet';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import routes from "./src/routes/index.js"; 
import { initSocket } from './src/utils/socket.js';
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from "body-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config()
const app = express()
const server = http.createServer(app);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(bodyParser.json());
app.use(helmet());
app.use("/api", routes);
initSocket(server);
app.use(morgan('dev'));
app.use("/uploads", express.static("uploads"));

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/uploads/meals", express.static(path.join(process.cwd(), "uploads", "meals")));

app.get('/', (req, res) => {
    res.send('Hello, RC App!');
});


const PORT = process.env.PORT || 3000;
server.listen(PORT,  async() => {
    console.log(`Server is running on port ${PORT}`);
});


