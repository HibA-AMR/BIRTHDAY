function Stars() {
  return (
    <div className="stars">
      {Array.from({ length: 45 }).map((_, i) => (
        <span
          key={i}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

export default Stars;