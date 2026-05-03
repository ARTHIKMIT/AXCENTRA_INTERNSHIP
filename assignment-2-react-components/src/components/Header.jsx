import React from 'react';

const Header = ({ title }) => {
  return (
    <header style={{ padding: '20px', backgroundColor: '#282c34', color: 'white', textAlign: 'center' }}>
      <h1>{title}</h1>
    </header>
  );
};

export default Header;
