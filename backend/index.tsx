import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';


const app : express.Application = express();
const server : http.Server = http.createServer(app);
const io : SocketIOServer = new SocketIOServer(server);

async function mockData() {
    const sentences = [
        "Learning consistently is the key to long-term success.",
        "Small daily improvements can lead to big results over time.",
        "Technology is changing the way students access education.",
        "Clear goals make it easier to track real progress.",
        "Practice helps turn knowledge into confidence.",
        "Good systems scale better than quick fixes.",
        "Feedback is essential for meaningful improvement.",
        "Discipline often matters more than motivation.",
        "Understanding fundamentals makes advanced topics easier.",
        "Consistency beats intensity when building skills."
        ];

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(sentences[Math.floor(Math.random() * sentences.length)]);
        }, 1000);
    });
}

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('audio-emit',async (data)=>{
        // console.log('Received audio data from', socket.id);
        console.log("Received audio data size:", data.byteLength);
        const mockDataResponse = await mockData();
        socket.emit('audio-response', mockDataResponse);
    })

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
})


server.listen(3002, () => {
    console.log('Server is listening on port 3002');
});