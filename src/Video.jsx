function Video({ next }) {
  return (
    <section className="section">
      <p className="eyebrow">A memory to keep forever</p>
      <h2>A Moment For You</h2>

      <p className="description">
        Some moments deserve to be replayed forever.
      </p>

      <div className="video-frame">
        <video controls playsInline>
          <source
            src="/video/1.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <button className="main-btn" onClick={next}>
        Continue →
      </button>
    </section>
  );
}

export default Video;