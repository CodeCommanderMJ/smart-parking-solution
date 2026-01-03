import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [parkingData, setParkingData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch parking data from backend API
    const fetchParkingData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/parking'); // your backend endpoint
        const data = await response.json();
        setParkingData(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching parking data:", error);
        setLoading(false);
      }
    };

    fetchParkingData();

    // Poll every 10 seconds for real-time updates
    const interval = setInterval(fetchParkingData, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="loading">Loading parking data...</div>;

  return (
    <div className="App">
      <h1>Smart Parking Dashboard</h1>
      <div className="parking-container">
        {parkingData.map((lot) => (
          <div
            key={lot.id}
            className={`parking-lot ${lot.occupied >= lot.capacity ? 'full' : ''}`}
          >
            <h2>{lot.name}</h2>
            <p>Capacity: {lot.capacity}</p>
            <p>Occupied: {lot.occupied}</p>
            {lot.occupied >= lot.capacity && <p className="alert">Overparking Alert!</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
