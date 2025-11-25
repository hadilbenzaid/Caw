import React from 'react';
import Exo1 from './Components/exo1';
import Exo2 from './Components/exo2';
import Exo3 from './Components/exo3';
import Exo4 from './Components/exo4';

const containerStyle = {
  fontFamily: "'Segoe UI', 'Roboto', sans-serif",
  background: 'linear-gradient(135deg, #fef3f2 0%, #e0f5ff 100%)',
  minHeight: '100vh',
  padding: '30px',
  color: '#333'
};

const titleStyle = {
  textAlign: 'center',
  color: '#d946ef',
  fontSize: '2.8rem',
  marginBottom: '10px',
  textShadow: '0 4px 15px rgba(217,70,239,0.2)'
};

export default function App() {
  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>TP React - State Exercises</h1>
      <p style={{ textAlign: 'center', color: '#7c3aed', fontSize: '1.3rem', marginBottom: '40px' }}>
        All exercises with beautiful styling
      </p>

      <Exo1 />
      <Exo2 />
      <Exo3 />
      <Exo4 />
    </div>
  );
}