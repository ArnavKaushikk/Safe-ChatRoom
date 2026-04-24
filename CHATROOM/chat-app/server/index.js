const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');
const { Socket } = require('socket.io');
app = express();
const http = require('http');
const server = http.createServer(app);
const io = require('socket.io')(server);
connectDB();

port = 5000;


app.use( cors());
app.use(express.json());
app.get()


io.on('connection', ()=>{
    console.log("socket established on server");
});

server.listen('3000' , ()=>{
    console.log('listening on port 3000');
});



    