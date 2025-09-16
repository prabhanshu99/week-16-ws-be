import { WebSocketServer, WebSocket } from "ws";
let allSocket = [];
const ws = new WebSocketServer({ port: 8080 });
ws.on("connection", function (socket) {
    socket.on("message", (message) => {
        // @ts-ignore
        const parsedMessage = JSON.parse(message); // to convert it into an object
        if (parsedMessage.type == "join") {
            allSocket.push({
                socket,
                room: parsedMessage.payload.roomId
            });
        }
        if (parsedMessage.type == "chat") {
            let currentuserRoom = null;
            // room join krne ke liye
            for (let i = 0; i < allSocket.length; i++) {
                if (allSocket[i]?.socket == socket) {
                    currentuserRoom = allSocket[i]?.room;
                }
            }
            // message send krne ke liye
            for (let i = 0; i < allSocket.length; i++) {
                if (allSocket[i]?.room == currentuserRoom) {
                    allSocket[i]?.socket.send(parsedMessage.payload.message);
                }
            }
        }
    });
});
//# sourceMappingURL=index.js.map