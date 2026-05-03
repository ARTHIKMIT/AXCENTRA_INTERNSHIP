import React from 'react';

const Footer = ({ year, companyName }) => {
  return (
    <footer style={{ padding: '15px', backgroundColor: '#f1f1f1', textAlign: 'center', marginTop: '20px' }}>
      <p>&copy; {year} {companyName}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
