import './App.css';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import Transfer from './Transfer';

function App() {
  const [connStat, setConnStat] = useState(false);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (connStat) {
      // const socket = io("192.168.68.50:5001", {transports: ["websocket"], cors: {origin: "192.168.68.50:3000"}});
      const socket = io("localhost:5001", {transports: ["websocket"]});
      setSocket(socket);

      console.log("Connected to socket server!");

      return () => {
        console.log("Cleanup!");
        socket.disconnect();
      };
    }
  }, [connStat]);


  return (
    <>
      {socket && connStat ? (
        <>
          <button onClick={() => setConnStat(!connStat)}>Disconnect</button>
          <Transfer socket={socket} />
        </>
      ) : (
        <>
          <button onClick={() => setConnStat(!connStat)}>Connect</button>
          <p>Disconnected from socket server!</p>
        </>
      )}
    </>
  );
}

export default App;
