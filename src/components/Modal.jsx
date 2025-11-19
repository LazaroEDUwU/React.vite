import React, { useState } from 'react';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', maxWidth: '500px', textAlign: 'center' }}>
        {children}
        <button onClick={onClose} style={{ marginTop: '20px', backgroundColor: '#f44336', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>Cerrar</button>
      </div>
    </div>
  );
};

export default Modal;