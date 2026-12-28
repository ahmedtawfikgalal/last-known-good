import { useEffect, useState, useRef } from "react";

export default function LivePower({ assetId, ratedKw }) {
  const [power, setPower] = useState(null);

  const [count, setCount] = useState(0);

  const timerRef = useRef(null);

  useEffect(() => {
    console.log("start timer:", assetId);

    const timerId = setInterval(() => {
     
      console.log("tick:", assetId);
      setPower(Math.round(ratedKw * (0.5 + Math.random() * 0.3)));
      setCount((current) => current + 1);
    }, 1000);
     timerRef.current = timerId;

    return () => {
      console.log("stop timer:", assetId);
      clearInterval(timerId);
    };
  }, [assetId, ratedKw]);

  const handleStop = () => {
    clearInterval(timerRef.current);
  };
  
  return (
    <>
      <p>Live power: {power === null ? "--" : `${power} kW`}</p>
      <p>Readings received: {count}</p>
      <button type="button" onClick={handleStop}>
        Stop readings
      </button>
    </>
  );
}
