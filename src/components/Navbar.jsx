import React from 'react';

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: '#4caf50', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ color: 'white', margin: 0 }}>Mi Sitio</h2>
      <ul style={{ listStyle: 'none', display: 'flex', gap: '20px', margin: 0 }}>
        <li><a href="#home" style={{ color: 'white', textDecoration: 'none' }}>Inicio</a></li>
        <li><a href="#about" style={{ color: 'white', textDecoration: 'none' }}>Acerca de</a></li>
        <li><a href="#contact" style={{ color: 'white', textDecoration: 'none' }}>Contacto</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;