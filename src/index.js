import express from 'express'
import http from 'http'
import connectDB from './config/db.config.js';
import { config } from './config/server.config.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import errorHandler from './utils/errorHandler.js';
import authRouter from './routes/auth.routes.js';

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

await connectDB();
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));
app.get('/', (req, res) => {
  res.status(200).send('Welcome to Chalk Digital Backend.');
});

app.use("/api", authRouter)

app.use(errorHandler);

server.listen(config.PORT, () => {
  console.log(`Server running at ${config.PORT}`);
});