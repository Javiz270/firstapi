//import modulo express
const express = require('express');

//creat an instance
const app = express();

const users = [];

//Middleware
app.use(express.json());

app.get("/hello", (request, response) =>{
    response.send ("Hello word");
});

app.post("/user", (request, response) =>{
    users.push(request.body);
    response.send("User added successfully");
} );

app.get("/user", (request, response) =>{
    response.send(users);
});

app.get("/user/:id", (request, response) =>{
    const id = request.params.id;
    const userFound = users.find((user) => user.id === id);
    response.send(userFound);
});

app.put("/user/:id", (request, response) =>{
    const id = request.params.id;
    const userFound = users.find((user) => user.id === id);
    const requestPwd = request.body.password;
    const requestUsername = request.body.username;
    userFound.pwd = requestPwd;
    userFound.username = requestUsername;
    response.send("User updated successfully");
});

app.delete("/user/:id", (request, response) =>{
    const id = request.params.id;
    const userFound = users.find((user) => user.id == id);
    users.splice(users.indexOf(userFound), 1);
    response.send("User deleted successfully");
});

