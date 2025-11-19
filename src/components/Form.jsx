import React, { useState } from 'react';

const Form = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Nombre: ${name}, Email: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ backgroundColor: '#f1f8e9', padding: '20px', borderRadius: '10px', maxWidth: '400px' }}>
      <h3 style={{ color: '#4caf50' }}>Contáctanos</h3>
      <input
        type="text"
        placeholder="Tu nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ display: 'block', margin: '10px 0', padding: '10px', width: '100%', border: '1px solid #ccc', borderRadius: '5px' }}
      />
      <input
        type="email"
        placeholder="Tu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: 'block', margin: '10px 0', padding: '10px', width: '100%', border: '1px solid #ccc', borderRadius: '5px' }}
      />
      <button type="submit" style={{ backgroundColor: '#4caf50', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', width: '100%' }}>Enviar</button>
    </form>
  );
};

export default Form;