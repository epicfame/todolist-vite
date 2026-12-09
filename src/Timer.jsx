import { useEffect, useRef, useState } from "react";

export function Timer({ label, duration }) {
  const [remainingDuration, setRemainingDuration] = useState(0);
  // const endMs = useRef(0);
  const [endMs, setEndMs] = useState(Date.now());

  useEffect(() => {
    // Pertama kali dirender kalau mau jalanin waktu dirender masukain ke sini
    // endMs.current = Date.now() + duration;
    setEndMs(Date.now() + duration);
  }, []);

  useEffect(() => {
    const handle = () => {
      console.log("1");
      setInterval(() => {
        const remainingDuration = Math.max(0, endMs - Date.now());
        setRemainingDuration(remainingDuration);
        if (remainingDuration < 0) {
          clearInterval(handle);
        }
      }, 100);
    };
    handle();
  });

  return (
    <div>
      <p>{label}</p>
      <h3>{formatDuration(remainingDuration)}</h3>
    </div>
  );
}

function formatDuration(duration) {
  const SECONDS_IN_MINUTE = 60;
  const seconds = duration / 1000;
  const minutes = Math.floor(seconds / SECONDS_IN_MINUTE);
  const remainingSecond = seconds % SECONDS_IN_MINUTE;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSecond).padStart(2, "0")}`;
}
