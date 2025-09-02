import { useEffect, useState } from "react";

const colors = { red: "green", green: "yellow", yellow: "red" };
const TIMINGS = { red: 2000, green: 2000, yellow: 2000 };

export default function TrafficLight() {
  const [light, setLight] = useState("red");

  useEffect(() => {
    const id = setTimeout(() => setLight(colors[light]), TIMINGS[light]);
    return () => clearTimeout(id);
  }, [light]);
  return (
    <div className="ramzor-wrap">
      <div className="ramzor-box">
        <div className= {`lamp red ${light === "red" ? "on" : ""}`} />
        <div className={`lamp yellow ${light ==="yellow" ? "on":""}` } />
        <div className={`lamp green ${light === "green" ? "on" : ""}`} />
      </div>
    </div>
  );
}
