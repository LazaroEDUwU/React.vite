import React, { useState } from 'react';

const Accordion = () => {
  const [active, setActive] = useState(null);

  const items = [
    { title: 'Sección 1', content: 'Contenido de la primera sección.' },
    { title: 'Sección 2', content: 'Contenido de la segunda sección.' },
    { title: 'Sección 3', content: 'Contenido de la tercera sección.' }
  ];

  return (
    <div>
      {items.map((item, index) => (
        <div key={index} style={{ marginBottom: '10px' }}>
          <button
            onClick={() => setActive(active === index ? null : index)}
            style={{
              width: '100%',
              padding: '15px',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1976d2'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#2196f3'}
          >
            {item.title}
          </button>
          {active === index && (
            <div style={{ padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '5px', marginTop: '5px' }}>
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;