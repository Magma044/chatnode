const socket = io()

const divLogin = document.getElementById("login");
const divChat = document.getElementById("chat");
const inputUsername = document.getElementById("username");
const btnLogin = document.getElementById("entra");
const divMessaggi = document.getElementById("messaggi");
const inputMessaggi = document.getElementById("msgBox");
const btnInvia = document.getElementById("invia");

let username = "";

btnLogin.addEventListener("click", () =>{
    username = inputUsername.value.trim();
    if(username){
        socket.emit("login", username);
        divLogin.style.display = "none";
        divChat.style.display = "block";
    }
});

btnInvia.addEventListener("click", inviaMessaggio);

function inviaMessaggio(){
    const testo = inputMessaggi.value.trim();
    if(testo){
        socket.emit("message", testo);
        inputMessaggi.value = "";
    }
};

socket.on("history", (messages) => {
    messages.forEach(msg => aggiungiMessaggio(msg));
});

socket.on("message", (msg) => {
    aggiungiMessaggio(msg);
});

socket.on("notification", (text) => {
    aggiungiNotifica(text);
});

function aggiungiMessaggio(msg){
    const div = document.createElement("div");
    div.textContent = `[${msg.time}] ${msg.user}: ${msg.text}`;
    divMessaggi.appendChild(div);
    div.classList.add("messaggio")
    divMessaggi.scrollTop = divMessaggi.scrollHeight;
}

function aggiungiNotifica(text){
    const div = document.createElement("div");
    div.textContent = `${text}`;
    div.classList.add("notifica");
    divMessaggi.appendChild(div);
    divMessaggi.scrollTop = divMessaggi.scrollHeight;
}