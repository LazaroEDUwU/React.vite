import React from 'react';

const Table = () => {
  const data = [
    { nombre: 'Juan', edad: 25, ciudad: 'Madrid' },
    { nombre: 'Ana', edad: 30, ciudad: 'Barcelona' },
    { nombre: 'Pedro', edad: 28, ciudad: 'Valencia' }
  ];

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <thead>
        <tr style={{ backgroundColor: '#4caf50', color: 'white' }}>
          <th style={{ padding: '10px' }}>Nombre</th>
          <th style={{ padding: '10px' }}>Edad</th>
          <th style={{ padding: '10px' }}>Ciudad</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
            <td style={{ padding: '10px', textAlign: 'center' }}>{row.nombre}</td>
            <td style={{ padding: '10px', textAlign: 'center' }}>{row.edad}</td>
            <td style={{ padding: '10px', textAlign: 'center' }}>{row.ciudad}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;