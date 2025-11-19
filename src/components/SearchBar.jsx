import React, { useState } from 'react';

const SearchBar = () => {
  const [query, setQuery] = useState('');

  const handleSearch = () => alert(`Buscando: ${query}`);

  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      <input
        type="text"
        placeholder="Buscar..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          flex: 1,
          backgroundColor: 'white'
        }}
      />
      <button
        onClick={handleSearch}
        style={{
          padding: '10px 20px',
          backgroundColor: '#ff9800',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          transition: 'background 0.3s'
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = '#f57c00'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#ff9800'}
      >
        Buscar
      </button>
    </div>
  );
};

export default SearchBar;