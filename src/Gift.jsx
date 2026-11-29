function Gift({ next }) {
  return (
    <section className="section">
      <p className="eyebrow">A wish just for you</p>
      <h2>Birthday Wishes</h2>

      <div className="card">
        <p>
          May your smile never fade.
        </p>

        <p>
          May your dreams become reality.
        </p>

        <p>
          May you always find reasons to be happy.
        </p>

        <p>
          And may this year be one of your best chapters yet.
        </p>

        <h2 style={{ color: "#a8d5b5", marginTop: 20 }}>
          Happy Birthday! ♡
        </h2>
      </div>

      <button className="main-btn" onClick={next}>
        The last page →
      </button>
    </section>
  );
}

export default Gift;