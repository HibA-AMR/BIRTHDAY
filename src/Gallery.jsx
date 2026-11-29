function Gallery({ next }) {
  const photos = [
    "/images/1.jpeg",
    "/images/2.jpeg",
    "/images/3.jpeg",
    "/images/4.jpeg",
    "/images/5.jpeg",
    "/images/6.jpeg",
  ];

  return (
    <section className="section">
      <p className="eyebrow">Little pieces of us</p>
      <h2>Our Memories</h2>

      <p className="description">
        Every picture holds a memory I never want to forget.
      </p>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <img src={photo} alt={`Memory ${index + 1}`} key={photo} />
        ))}
      </div>

      <button className="main-btn" onClick={next}>
        One more surprise →
      </button>
    </section>
  );
}

export default Gallery;