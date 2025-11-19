import React from 'react';

const Header = () => {
  return (
    <header style={{ backgroundColor: '#f0f0f0', padding: '10px', textAlign: 'center' }}>
      <h1>Mi Página Web hecha con React</h1>
      <nav>
        <a href="#home">Inicio</a> | <a href="#about">Acerca de</a>
      </nav>
    </header>
  );
};

export default Header;