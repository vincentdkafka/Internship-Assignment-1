import React from 'react';
import type { ButtonProperties } from '../../types';

interface ButtonElementProps {
  properties: ButtonProperties;
  isSelected: boolean;
  onClick: () => void;
}

const ButtonElement: React.FC<ButtonElementProps> = ({ properties, isSelected, onClick }) => {
  const {
    text,
    fontSize,
    color,
    backgroundColor,
    borderColor,
    borderWidth,
    borderRadius,
    padding,
    width,
    height,
  } = properties;

  const buttonStyle: React.CSSProperties = {
    fontSize: `${fontSize}px`,
    color,
    backgroundColor: backgroundColor || '#3b82f6',
    border: borderWidth ? `${borderWidth}px solid ${borderColor || '#000'}` : 'none',
    borderRadius: `${borderRadius || 0}px`,
    padding: `${padding || 12}px`,
    width: width ? `${width}px` : 'auto',
    height: height ? `${height}px` : 'auto',
    minWidth: '80px',
    minHeight: '36px',
    cursor: 'pointer',
    outline: isSelected ? '2px solid #3b82f6' : 'none',
    outlineOffset: '2px',
    transition: 'all 0.2s ease',
    fontWeight: '500',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClick();
  };

  return (
    <button
      style={buttonStyle}
      onClick={handleClick}
      className={`
        relative
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
        hover:shadow-md hover:scale-105
        active:scale-95
        focus:outline-none
      `}
      type="button"
    >
      {text || 'Button'}
    </button>
  );
};

export default ButtonElement;
