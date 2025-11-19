import React, { useState } from 'react';

const Slider = () => {
  const slides = [
    { id: 1, content: '¡Bienvenido a la página!', bg: '#e3f2fd' },
    { id: 2, content: 'Explora nuestros componentes.', bg: '#c8e6c9' },
    { id: 3, content: '¡Diviértete programando!', bg: '#fff3e0' }
  ];
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((current + 1) % slides.length);
  const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '300px', overflow: 'hidden', borderRadius: '10px' }}> {/* Más alto */}
      <div style={{ backgroundColor: slides[current].bg, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333' }}>
        <h2>{slides[current].content}</h2>
      </div>
      <button onClick={prevSlide} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '10px', borderRadius: '50%' }}>‹</button>
      <button onClick={nextSlide} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '10px', borderRadius: '50%' }}>›</button>
    </div>
  );
};

export default Slider;