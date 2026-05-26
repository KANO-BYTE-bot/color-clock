import { useState, useEffect } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update the clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <h1 className="clock-title">Color Clock</h1>
      <div className="clock-box">
        <p className="clock-time">
          {format(currentTime, "hh:mm:ss aa")}
        </p>
        <p className="clock-date">
          {format(currentTime, "EEEE, MMMM do yyyy")}
        </p>
      </div>
    </div>
  );
}

export default App;
