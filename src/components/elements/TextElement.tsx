import React from 'react';
import type { TextProperties } from '../../types';

interface TextElementProps {
  properties: TextProperties;
  isSelected: boolean;
  onClick: () => void;
}

const TextElement: React.FC<TextElementProps> = ({ properties, isSelected, onClick }) => {
  const {
    content,
    fontSize,
    color,
    fontWeight,
    textAlign,
    backgroundColor,
    borderColor,
    borderWidth,
    borderRadius,
    padding,
    width,
    height,
  } = properties;

  const style: React.CSSProperties = {
    fontSize: `${fontSize}px`,
    color,
    fontWeight,
    textAlign,
    backgroundColor: backgroundColor || 'transparent',
    border: borderWidth ? `${borderWidth}px solid ${borderColor || '#000'}` : 'none',
    borderRadius: `${borderRadius || 0}px`,
    padding: `${padding || 0}px`,
    width: width ? `${width}px` : 'auto',
    height: height ? `${height}px` : 'auto',
    minHeight: '20px',
    cursor: 'pointer',
    outline: isSelected ? '2px solid #3b82f6' : 'none',
    outlineOffset: '2px',
    transition: 'all 0.2s ease',
  };

  return (
    <div
      style={style}
      onClick={onClick}
      className={`
        relative
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
        hover:shadow-sm
      `}
    >
      {content || 'Click to edit text'}
    </div>
  );
};

export default TextElement;
