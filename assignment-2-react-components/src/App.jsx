import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Button from './components/Button';
import Form from './components/Form';
import './App.css';

function App() {
  const [formDataList, setFormDataList] = useState([]);
  const [clickCount, setClickCount] = useState(0);

  const handleFormSubmit = (data) => {
    setFormDataList([...formDataList, data]);
  };

  const handleButtonClick = () => {
    setClickCount(clickCount + 1);
  };

  return (
    <div className="App">
      <Header title="React Components Practice" />
      
      <main style={{ padding: '20px', minHeight: '80vh' }}>
        <section>
          <h2>1. Form & Dynamic State Rendering</h2>
          <Form onSubmit={handleFormSubmit} />
          
          <h3>Submitted Data:</h3>
          {formDataList.length === 0 ? <p>No data submitted yet.</p> : (
            <ul>
              {formDataList.map((data, index) => (
                <li key={index}>{data.name} - {data.email}</li>
              ))}
            </ul>
          )}
        </section>

        <section style={{ marginTop: '40px' }}>
          <h2>2. Button Component</h2>
          <Button text={`Click me! (Clicked ${clickCount} times)`} onClick={handleButtonClick} />
        </section>

        <section style={{ marginTop: '40px' }}>
          <h2>3. Card Components (Props)</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <Card 
              title="React Basics" 
              description="Learn the fundamentals of React including components, props, and state." 
            />
            <Card 
              title="Advanced Hooks" 
              description="Dive deep into useEffect, useContext, and custom hooks." 
            />
          </div>
        </section>
      </main>

      <Footer year={2026} companyName="My Practice Inc" />
    </div>
  );
}

export default App;
