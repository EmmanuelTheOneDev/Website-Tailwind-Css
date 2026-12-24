function Star({ fill }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={fill} aria-hidden="true">
      <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" />
    </svg>
  );
}

// Shows only as many stars as the rating needs:
// 4.5 -> 4 full stars + 1 half star
export default function Stars({ rating }) {
  const stars = [];
  for (let i = 0; i < Math.ceil(rating); i++) {
    stars.push(Math.min(rating - i, 1));
  }

  return (
    <div className="flex gap-0.5">
      {/* One shared gradient for every half star */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="half-star">
            <stop offset="50%" stopColor="#FFC633" />
            <stop offset="50%" stopColor="#e5e5e5" />
          </linearGradient>
        </defs>
      </svg>
      {stars.map((fill, i) => (
        <Star key={i} fill={fill === 1 ? "#FFC633" : "url(#half-star)"} />
      ))}
    </div>
  );
}
