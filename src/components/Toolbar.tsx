import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { ElementType } from '../types';


interface DraggableItemProps {
  id: string;
  type: ElementType;
  icon: React.ReactNode;
  label: string;
}

const DraggableItem: React.FC<DraggableItemProps> = ({ id, type, icon, label }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data: {
      type,
      isNew: true,
    },
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        flex flex-col items-center justify-center p-4 bg-white border-2 border-gray-200 
        rounded-lg cursor-grab hover:border-blue-400 hover:shadow-md transition-all duration-200
        ${isDragging ? 'opacity-50 cursor-grabbing' : ''}
      `}
    >
      <div className="text-2xl mb-2 text-gray-600">
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-700">
        {label}
      </span>
    </div>
  );
};


const Toolbar: React.FC = () => {
  const toolbarItems = [
    {
      id: 'text-tool',
      type: 'text' as ElementType,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 5h18v2H3V5zm0 6h12v2H3v-2zm0 6h18v2H3v-2z" fill="currentColor"/>
        </svg>
      ),
      label: 'Text',
    },
    {
      id: 'image-tool',
      type: 'image' as ElementType,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      label: 'Image',
    },
    {
      id: 'button-tool',
      type: 'button' as ElementType,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="8" width="18" height="8" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M12 12h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      label: 'Button',
    },
  ];

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 flex flex-col">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Elements
        </h2>
        <p className="text-sm text-gray-600">
          Drag elements to the canvas
        </p>
      </div>

      <div className="space-y-3">
        {toolbarItems.map((item) => (
          <DraggableItem
            key={item.id}
            id={item.id}
            type={item.type}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="text-xs text-gray-500 space-y-1">
          <p>💡 <strong>Tip:</strong> Drag elements from here to the canvas</p>
          <p>🎯 Click elements on canvas to edit properties</p>
          <p>📱 Use the viewport toggle for responsive preview</p>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
