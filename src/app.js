import express from 'express';
import{createServer} from 'node:http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import { connectToSocket } from './controler/socketmanager.js';
import router from './routes/users.routs.js';
const app = express();
const server=createServer(app);
const io = connectToSocket(server);
app.set("port",(process.env.PORT || 5000));
app.use(cors());
app.use(express.json({"limit": "40kb"}));
app.use(express.urlencoded({extended:true,limit:"40kb"}));

app.use("/api/v1/users",router);
const start= async () => {
    const connect = await mongoose.connect('mongodb+srv://tridibbag2004:Tridib%408101@cluster0.gufq48q.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');
    console.log('Connected to MongoDB');
   server.listen(app.get("port"), () => {
        console.log('Server is running on port 5000');
    });     
}
start();