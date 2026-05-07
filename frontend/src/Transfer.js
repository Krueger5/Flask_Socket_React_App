import { useEffect, useState } from 'react';

export default function Transfer({socket}) {
	const [myData, setMyData] = useState('');
	const [BData, setBData] = useState('');
	
  useEffect(() => {
    const handleData = (data) => {
      if (data.data) setMyData(data.data);
      else setBData(data.BData);
    };

    socket.on("data", handleData);
    return () => {
      socket.off();
    };
  }, [socket]);


	return (
		<>
      <p>{myData}</p>
      <p>{BData}</p>
		</>
	);
}