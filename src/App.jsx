import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Button from './components/Button';
import Card from './components/Card';
import List from './components/List';
import Slider from './components/Slider';
import Form from './components/Form';
import Modal from './components/Modal';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleClick = () => alert('¡Botón clickeado!');
  const items = ['imagen 1', 'Elemento 2', 'app 3'];

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      backgroundColor: '#e3f2fd', 
      height: '100vh', 
      width: '100%', 
      display: 'flex', 
      flexDirection: 'column' 
    }}>
      <Navbar />
      <main style={{ 
        flex: 1, 
        padding: '40px', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '30px', 
        overflowY: 'auto' 
      }}>
        <div style={{ gridColumn: '1 / -1', minHeight: '300px', backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <Slider />
        </div>
        <div style={{ minHeight: '400px', width: '100%', backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', color: '#333' }}>
          <Card title="Bienvenido" content="pagina web con react vite, lazarin" />
        </div>
        <div style={{ minHeight: '400px', width: '100%', backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', color: '#333' }}>
          <Form />
        </div>
        <div style={{ minHeight: '400px', width: '100%', backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', color: '#333' }}>
          <List items={items} />
          <Button text="Dale click aqui y gana un iphone" onClick={handleClick} />
          <button onClick={() => setIsModalOpen(true)} style={{ backgroundColor: '#4caf50', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', marginTop: '20px' }}>ventana emergente</button>
        </div>
      </main>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3>mensajito emergente</h3>
        <p>Lazarin el mas na</p>
      </Modal>
      <Footer />
    </div>
  );
};

export default App;