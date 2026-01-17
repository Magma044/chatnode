const http = require("http")
const fs = require("fs")
const path = require("path")
const nw = require("socket.io")

const hostname = "127.0.0.1";
const port = 3000;

function requestHandler(req, res) {
    if(req.url == "/"){
        const filepath = path.join(__dirname,"public/index.html");
        fs.readFile(filepath, (err,data) => {
            if(err){
                res.writeHead(404, {"Content-Type":"text/plain"});
                res.end("Pagina non trovata");
            }
            else{
                res.writeHead(200, {"Content-Type":"text/html"});
                res.end(data);
            }
        });
    }
    
    else if(req.url == "/index.css"){
        const filepath = path.join(__dirname,"public/index.css");
        fs.readFile(filepath, (err,data) => {
            if(err){
                res.writeHead(404, {"Content-Type":"text/plain"});
                res.end("Pagina non trovata");
            }
            else{
                res.writeHead(200, {"Content-Type":"text/css"});
                res.end(data);
            }
        });
    }

    else if(req.url == "/client.js"){
        const filepath = path.join(__dirname,"public/client.js");
        fs.readFile(filepath, (err,data) => {
            if(err){
                res.writeHead(404, {"Content-Type":"text/plain"});
                res.end("Pagina non trovata");
            }
            else{
                res.writeHead(200, {"Content-Type":"text/javascript"});
                res.end(data);
            }
        });
    }

    else{
        res.writeHead(404, {"Content-Type":"text/plain"});
        res.end("Pagina non trovata");
    }
}

const server = http.createServer(requestHandler);

server.listen(port, hostname, () => {
  console.log(`Server in esecuzione a http://${hostname}:${port}/`);
});

//Server socket.io

const io = new nw.Server(server)

let utenti = {};
let messaggi = [];

io.on("connection", (socket) => {
    console.log("Nuovo client connesso: ", socket.id)

    socket.on("login", username => {
        utenti[socket.id] = username;
        socket.emit("history", messaggi)
        io.emit("notification", `[System] ${username} si è connesso`)
    });

    socket.on("message", testo =>{
        const messaggio = {
            user: utenti[socket.id],
            text: testo,
            time: new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})
        }
        messaggi.push(messaggio);
        io.emit("message", messaggio)
    });

    socket.on("disconnect", () => {
        const username = utenti[socket.id]
        delete utenti[socket.id]

        if(username){
            io.emit("notification", `[System] ${username} si è disconnesso`)
        }
    })
});