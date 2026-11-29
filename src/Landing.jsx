function Landing({ next }) {
  return (
    <section className="section">
      <p className="eyebrow">A little surprise for someone special</p>

      <h1>
        Your <span>Special Day</span>
      </h1>

      <p className="description">
        A little website, a thousand feelings,
        and one very special person.
        Happy birthday, Adam. 💚
      </p>

      <button className="main-btn" onClick={next}>
        Open your surprise →
      </button>
    </section>
  );
}

export default Landing;