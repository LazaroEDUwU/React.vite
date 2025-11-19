import React from 'react';

const List = ({ items }) => {
  return (
    <ul style={{ color: '#333' }}> {/* Texto negro */}
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};

export default List;