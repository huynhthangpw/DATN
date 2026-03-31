import express, { request, response } from 'express';
import taskRouters from './routes/tasksRouters.js'
import connectDB from './config/db.js';
import dotenv from 'dotenv'
import cors from 'cors';

dotenv.config()

const PORT = process.env.PORT || 5001;

const app = express();

//middlewares
app.use(express.json());
app.use(cors({origin: ["http://localhost:5173", "http://abc.com"]}));

app.use(express.urlencoded({extended: true}))

app.use("/api/tasks", taskRouters)

connectDB().then(() => {
    app.listen(PORT, () => {
    console.log(`server bắt đầu trên cổng ${PORT}`);
    });
});



