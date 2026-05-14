import socket from "./socket";
import Home from "./pages/Home";
import Room from "./pages/Room";
import Toast from "./components/Toast";
import useShareARoom from "./hooks/useShareARoom";
import "./index.css";

function App() {
  const {
    loggedInUser,
    setLoggedInUser,
    createRoom,
    createRoomPassword,
    setCreateRoomPassword,
    joinRoom,
    roomCode,
    setRoomCode,
    joinedRoomPassword,
    setJoinedRoomPassword,
    error,
    joinedRoom,
    popUp,
    setpopUp,
    leaveRoom,
    sendFile,
    sentFiles,
    receivedFiles,
    users,
    uploadProgress,
    downloadProgress,
    chat,
    sendMessage,
    message,
    setMessage,
  } = useShareARoom();

  return (
    <>
      {!joinedRoom ? (
        <>
          <Home
            loggedInUser={loggedInUser}
            setLoggedInUser={setLoggedInUser}
            createRoom={createRoom}
            createRoomPassword={createRoomPassword}
            setCreateRoomPassword={setCreateRoomPassword}
            joinRoom={joinRoom}
            roomCode={roomCode}
            setRoomCode={setRoomCode}
            joinedRoomPassword={joinedRoomPassword}
            setJoinedRoomPassword={setJoinedRoomPassword}
            error={error}
          />
        </>
      ) : (
        <>
          <Room
            loggedInUser={loggedInUser}
            setLoggedInUser={setLoggedInUser}
            roomCode={roomCode}
            joinedRoom={joinedRoom}
            setpopUp={setpopUp}
            leaveRoom={leaveRoom}
            sendFile={sendFile}
            sentFiles={sentFiles}
            receivedFiles={receivedFiles}
            users={users}
            socket={socket.id}
            uploadProgress={uploadProgress}
            downloadProgress={downloadProgress}
            chat={chat}
            sendMessage={sendMessage}
            message={message}
            setMessage={setMessage}
          />
        </>
      )}

      {popUp && <Toast popUp={popUp} />}
    </>
  );
}

export default App;
