const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname,'public')));
app.use(express.json());

const USERS = {
  "Ryan Ruwende":"Ryan123!",
  "Carol Nyangu":"Carol456!",
  "Solomon Mzumara":"Solomon789!",
  "Avalon Majecha":"Avalon321!",
  "Tinashe Mavedzenge":"Tinashe654!",
  "Natasha Chidzwondo":"Natasha987!",
  "Michael Dzheka":"Michael000!"
};

app.post('/login',(req,res)=>{
  const {username,password} = req.body;
  if(USERS[username] && USERS[username]===password) res.json({success:true, username});
  else res.json({success:false});
});

let posts = [], chat = [];

io.on('connection', socket=>{
  socket.emit('init',{posts, chat});
  socket.on('newPost', data=>{ posts.push(data); io.emit('newPost', data); });
  socket.on('chatMessage', msg=>{ chat.push(msg); io.emit('chatMessage', msg); });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log('Server running on port', PORT));
