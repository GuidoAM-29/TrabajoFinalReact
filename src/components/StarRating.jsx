import React from 'react';

const StarRating = ({ rating = 0, totalStars = 5, onRate }) => {
  const stars = [];

  for (let i = 1; i <= totalStars; i++) {
    const starStyle = {
      color: i <= rating ? '#FFD700' : '#ccc',
      cursor: onRate ? 'pointer' : 'default',
      fontSize: '20px',
      marginRight: '5px'
    };

    stars.push(
      <span
        key={i}
        style={starStyle}
        onClick={() => onRate && onRate(i)}
        role={onRate ? 'button' : 'img'}
        aria-label={`Estrella ${i}`}
      >
        ★
      </span>
    );
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
      {stars}
      {rating > 0 && (
        <span style={{ marginLeft: '10px', fontSize: '14px', color: '#666' }}>
          ({rating.toFixed(1)})
        </span>
      )}
    </div>
  );
};

export default StarRating;
