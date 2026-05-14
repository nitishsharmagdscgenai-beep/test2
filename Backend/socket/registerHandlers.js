import { rooms, usersInRoom, generateRoomCode } from "./roomStore.js";

const ROOM_TTL_MS = 3600000;

/**
 * @param {import("socket.io").Server} io
 */
export function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log("✅ A new user connected:", socket.id);

    socket.on("createRoom", (password) => {
      if (!password) {
        socket.emit("roomError", "Password is required to create a room");
        return;
      }

      const code = generateRoomCode();
      rooms[code] = {
        password,
        members: [],
        createdAt: Date.now(),
        timeout: null,
      };

      socket.join(code);
      rooms[code].members.push(socket.id);

      socket.emit("roomCreated", code);

      rooms[code].timeout = setTimeout(() => {
        io.in(code).socketsLeave(code);
        delete rooms[code];
        delete usersInRoom[code];
      }, ROOM_TTL_MS);

      if (!usersInRoom[code]) usersInRoom[code] = [];
      usersInRoom[code].push({
        id: socket.id,
        name: `User-${socket.id.substring(0, 3)}`,
      });

      socket.emit("roomJoined", code);
      io.to(code).emit("updateUsers", usersInRoom[code]);
    });

    socket.on("joinRoom", ({ code, joinedRoomPassword }) => {
      const room = rooms[code];
      if (!room) {
        socket.emit("roomError", "❌ Room does not exist");
        return;
      }
      if (room.password !== joinedRoomPassword) {
        socket.emit("roomError", "❌ Incorrect password");
        return;
      }

      socket.join(code);
      room.members.push(socket.id);

      socket.emit("roomJoined", code);

      if (!usersInRoom[code]) usersInRoom[code] = [];
      usersInRoom[code].push({
        id: socket.id,
        name: `User-${socket.id.substring(0, 3)}`,
      });

      socket.emit("roomJoined", code);
      io.to(code).emit("updateUsers", usersInRoom[code]);

      socket
        .to(code)
        .emit(
          "systemMessage",
          `👤 User ${socket.id.substring(0, 5)} joined the room`
        );
    });

    socket.on("leaveRoom", (code) => {
      socket.leave(code);

      if (usersInRoom[code]) {
        usersInRoom[code] = usersInRoom[code].filter((u) => u.id !== socket.id);
        io.to(code).emit("updateUsers", usersInRoom[code]);
      }

      socket
        .to(code)
        .emit(
          "systemMessage",
          `👤 User ${socket.id.substring(0, 5)} left the room`
        );
    });

    socket.on("chatMessage", ({ roomCode, msg }) => {
      if (!roomCode) return;
      io.to(roomCode).emit("chatMessage", { user: socket.id, text: msg });
    });

    socket.on("fileChunk", ({ roomCode, fileName, chunk, isLastChunk }) => {
      if (!roomCode) return;

      try {
        const safeChunk = Buffer.from(chunk);

        socket
          .to(roomCode)
          .emit("fileChunk", { fileName, chunk: safeChunk, isLastChunk });

        if (isLastChunk) {
          setTimeout(() => {
            socket
              .to(roomCode)
              .emit("fileComplete", { fileName, sender: socket.id });
          }, 100);
        }
      } catch (err) {
        console.error(`❌ File chunk error for ${fileName}:`, err.message);
      }
    });

    socket.on("fileMeta", ({ roomCode, fileName, fileSize }) => {
      if (!roomCode) return;
      socket.to(roomCode).emit("fileMeta", { fileName, fileSize });
    });

    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id);

      for (const roomCode of Object.keys(usersInRoom)) {
        const list = usersInRoom[roomCode];
        if (!list?.some((u) => u.id === socket.id)) continue;

        usersInRoom[roomCode] = list.filter((u) => u.id !== socket.id);
        io.to(roomCode).emit("updateUsers", usersInRoom[roomCode]);
        io.to(roomCode).emit(
          "systemMessage",
          `User ${socket.id.substring(0, 5)} disconnected`
        );
      }
    });
  });
}
