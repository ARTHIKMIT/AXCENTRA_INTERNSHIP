import React from 'react';

const Card = ({ title, description, imageUrl }) => {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', margin: '10px', maxWidth: '300px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      {imageUrl && <img src={imageUrl} alt={title} style={{ width: '100%', borderRadius: '4px' }} />}
      <h2 style={{ fontSize: '1.2rem', marginTop: '10px' }}>{title}</h2>
      <p style={{ color: '#555' }}>{description}</p>
    </div>
  );
};

export default Card;
