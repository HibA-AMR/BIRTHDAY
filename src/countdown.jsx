import { useEffect, useState } from "react";

function Countdown({ next }) {
  const [time, setTime] = useState(5);
  const [showGift, setShowGift] = useState(false);

  useEffect(() => {
    if (time === 0) {
      setShowGift(true);
      return;
    }

    const timer = setTimeout(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [time]);

  return (
    <section className="section">
      {!showGift ? (
        <>
          <p className="eyebrow">Something special is coming...</p>

          <h1>
            Adam's <span>Special Day</span>
          </h1>

          <div className="countdown-grid">
            {[
              ["00", "DAYS"],
              ["00", "HOURS"],
              ["00", "MINUTES"],
              [String(time).padStart(2, "0"), "SECONDS"],
            ].map(([value, label]) => (
              <div className="countdown-item" key={label}>
                <strong>{value}</strong>
                <small>{label}</small>
              </div>
            ))}
          </div>

          <p className="description">
            Counting down to celebrate you. 💚
          </p>
        </>
      ) : (
        <>
          <p className="eyebrow">A little gift for you...</p>

          <h1>
            Open your <span>surprise</span>
          </h1>

          <button className="gift-box" onClick={next} aria-label="Open your gift">
  <span className="gift-bow">
    <span></span>
    <span></span>
  </span>

  <span className="gift-lid"></span>

  <span className="gift-body">
    <span className="gift-ribbon"></span>
  </span>
</button>

          <p className="description">
            Click the gift, Adam. 💚
          </p>
        </>
      )}
    </section>
  );
}

export default Countdown;