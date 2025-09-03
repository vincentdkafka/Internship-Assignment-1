import React from 'react';
import { useDroppable, useDraggable } from '@dnd-kit/core';
import { useBuilder } from '../context/BuilderContext';
import type { CanvasElement, ElementType } from '../types';
import { TextElement, ImageElement, ButtonElement } from './elements';

interface DraggableElementProps {
  element: CanvasElement;
  isSelected: boolean;
  onSelect: () => void;
}

const DraggableElement: React.FC<DraggableElementProps> = ({ element, isSelected, onSelect }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: element.id,
    data: {
      type: element.type,
      isNew: false,
      element,
    },
  });

  const style: React.CSSProperties = {
    position: 'absolute',
    left: element.position.x,
    top: element.position.y,
    zIndex: element.zIndex,
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.5 : 1,
  };

  const renderElement = () => {
    const commonProps = {
      isSelected,
      onClick: onSelect,
    };

    switch (element.type) {
      case 'text':
        return <TextElement properties={element.properties as any} {...commonProps} />;
      case 'image':
        return <ImageElement properties={element.properties as any} {...commonProps} />;
      case 'button':
        return <ButtonElement properties={element.properties as any} {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
        ${isSelected ? 'z-50' : ''}
      `}
    >
      {renderElement()}
    </div>
  );
};


const Canvas: React.FC = () => {
  const { state, selectElement, addElement, moveElement } = useBuilder();
  const { elements, selectedElementId, viewport, canvasSize } = state;

  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas',
  });

  const handleCanvasClick = (e: React.MouseEvent) => {
  
    if (e.target === e.currentTarget) {
      selectElement(null);
    }
  };

  const canvasStyle: React.CSSProperties = {
    width: canvasSize.width,
    height: canvasSize.height,
    minHeight: '600px',
    backgroundColor: '#ffffff',
    position: 'relative',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    transform: viewport === 'mobile' ? 'scale(0.9)' : 'none',
    transformOrigin: 'top center',
  };

  const containerStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    overflow: 'auto',
    padding: '20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    backgroundColor: '#f9fafb',
  };

  return (
    <div style={containerStyle}>
      <div
        ref={setNodeRef}
        style={canvasStyle}
        onClick={handleCanvasClick}
        data-canvas="true"
        className={`
          shadow-lg
          ${isOver ? 'ring-2 ring-blue-400 ring-opacity-50' : ''}
        `}
      >
        
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />

        
        {elements.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-lg font-medium mb-2">Start Building</h3>
              <p className="text-sm">
                Drag elements from the toolbar to get started
              </p>
            </div>
          </div>
        )}

        
        {elements.map((element) => (
          <DraggableElement
            key={element.id}
            element={element}
            isSelected={element.id === selectedElementId}
            onSelect={() => selectElement(element.id)}
          />
        ))}

        
        {isOver && (
          <div className="absolute inset-0 bg-blue-100 bg-opacity-20 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center">
            <div className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg">
              Drop element here
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Canvas;
