import React from 'react';

const ImageGallery = () => {
  const images = [
    'https://via.placeholder.com/200x150/4caf50/ffffff?text=Img1',
    'https://via.placeholder.com/200x150/2196f3/ffffff?text=Img2',
    'https://via.placeholder.com/200x150/ff9800/ffffff?text=Img3'
  ];

  return (
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Imagen ${index + 1}`}
          style={{
            width: '150px',
            height: '100px',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            transition: 'transform 0.3s',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        />
      ))}
    </div>
  );
};

export default ImageGallery;