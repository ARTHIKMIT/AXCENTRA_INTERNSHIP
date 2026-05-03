import React from 'react';

const Button = ({ text, onClick, color = '#007bff' }) => {
  return (
    <button 
      onClick={onClick} 
      style={{ 
        padding: '10px 20px', 
        backgroundColor: color, 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer',
        fontWeight: 'bold'
      }}
    >
      {text}
    </button>
  );
};

export default Button;
