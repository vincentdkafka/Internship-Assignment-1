import React from 'react';
import type { ImageProperties } from '../../types';

interface ImageElementProps {
  properties: ImageProperties;
  isSelected: boolean;
  onClick: () => void;
}

const ImageElement: React.FC<ImageElementProps> = ({ properties, isSelected, onClick }) => {
  const {
    src,
    alt,
    backgroundColor,
    borderColor,
    borderWidth,
    borderRadius,
    padding,
    width,
    height,
  } = properties;

  const containerStyle: React.CSSProperties = {
    backgroundColor: backgroundColor || 'transparent',
    border: borderWidth ? `${borderWidth}px solid ${borderColor || '#000'}` : 'none',
    borderRadius: `${borderRadius || 0}px`,
    padding: `${padding || 0}px`,
    width: width ? `${width}px` : 'auto',
    height: height ? `${height}px` : 'auto',
    cursor: 'pointer',
    outline: isSelected ? '2px solid #3b82f6' : 'none',
    outlineOffset: '2px',
    transition: 'all 0.2s ease',
    display: 'inline-block',
  };

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: `${borderRadius || 0}px`,
  };

  return (
    <div
      style={containerStyle}
      onClick={onClick}
      className={`
        relative
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
        hover:shadow-sm
      `}
    >
      <img
        src={src || 'https://via.placeholder.com/200x150/cccccc/666666?text=No+Image'}
        alt={alt || 'Image'}
        style={imageStyle}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = 'https://via.placeholder.com/200x150/cccccc/666666?text=Error+Loading';
        }}
      />
    </div>
  );
};

export default ImageElement;
