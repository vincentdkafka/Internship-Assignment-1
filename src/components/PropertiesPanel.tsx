import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useBuilder } from '../context/BuilderContext';
import type { ElementProperties, TextProperties, ImageProperties, ButtonProperties } from '../types';


const TextPropertiesForm: React.FC<{ properties: TextProperties; onUpdate: (props: Partial<TextProperties>) => void }> = ({ properties, onUpdate }) => {
  const { register, watch } = useForm({
    defaultValues: properties,
  });

  const watchedValues = watch();

  useEffect(() => {
    onUpdate(watchedValues);
  }, [watchedValues, onUpdate]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
        <textarea
          {...register('content')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          rows={3}
          placeholder="Enter text content..."
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Font Size</label>
          <input
            {...register('fontSize', { valueAsNumber: true })}
            type="number"
            min="8"
            max="72"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
          <input
            {...register('color')}
            type="color"
            className="w-full h-10 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Font Weight</label>
          <select
            {...register('fontWeight')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="normal">Normal</option>
            <option value="semibold">Semibold</option>
            <option value="bold">Bold</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Text Align</label>
          <select
            {...register('textAlign')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Background Color</label>
        <input
          {...register('backgroundColor')}
          type="color"
          className="w-full h-10 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Padding</label>
          <input
            {...register('padding', { valueAsNumber: true })}
            type="number"
            min="0"
            max="50"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Border Radius</label>
          <input
            {...register('borderRadius', { valueAsNumber: true })}
            type="number"
            min="0"
            max="50"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

const ImagePropertiesForm: React.FC<{ properties: ImageProperties; onUpdate: (props: Partial<ImageProperties>) => void }> = ({ properties, onUpdate }) => {
  const { register, watch } = useForm({
    defaultValues: properties,
  });

  const watchedValues = watch();

  useEffect(() => {
    onUpdate(watchedValues);
  }, [watchedValues, onUpdate]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
        <input
          {...register('src')}
          type="url"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Alt Text</label>
        <input
          {...register('alt')}
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          placeholder="Description of the image"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
          <input
            {...register('width', { valueAsNumber: true })}
            type="number"
            min="50"
            max="800"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
          <input
            {...register('height', { valueAsNumber: true })}
            type="number"
            min="50"
            max="600"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Background Color</label>
        <input
          {...register('backgroundColor')}
          type="color"
          className="w-full h-10 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Padding</label>
          <input
            {...register('padding', { valueAsNumber: true })}
            type="number"
            min="0"
            max="50"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Border Radius</label>
          <input
            {...register('borderRadius', { valueAsNumber: true })}
            type="number"
            min="0"
            max="50"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

const ButtonPropertiesForm: React.FC<{ properties: ButtonProperties; onUpdate: (props: Partial<ButtonProperties>) => void }> = ({ properties, onUpdate }) => {
  const { register, watch } = useForm({
    defaultValues: properties,
  });

  const watchedValues = watch();

  useEffect(() => {
    onUpdate(watchedValues);
  }, [watchedValues, onUpdate]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
        <input
          {...register('text')}
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          placeholder="Button text..."
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Font Size</label>
          <input
            {...register('fontSize', { valueAsNumber: true })}
            type="number"
            min="8"
            max="32"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Text Color</label>
          <input
            {...register('color')}
            type="color"
            className="w-full h-10 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Background Color</label>
        <input
          {...register('backgroundColor')}
          type="color"
          className="w-full h-10 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Click Action (URL)</label>
        <input
          {...register('onClick')}
          type="url"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          placeholder="https://example.com"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Padding</label>
          <input
            {...register('padding', { valueAsNumber: true })}
            type="number"
            min="4"
            max="32"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Border Radius</label>
          <input
            {...register('borderRadius', { valueAsNumber: true })}
            type="number"
            min="0"
            max="50"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
};


const PropertiesPanel: React.FC = () => {
  const { state, updateElement, deleteElement, selectElement, getSelectedElement } = useBuilder();
  const selectedElement = getSelectedElement();

  const handleUpdate = (properties: Partial<ElementProperties>) => {
    if (selectedElement) {
      updateElement(selectedElement.id, properties);
    }
  };

  const handleDelete = () => {
    if (selectedElement) {
      deleteElement(selectedElement.id);
      selectElement(null);
    }
  };

  if (!selectedElement) {
    return (
      <div className="w-80 bg-gray-50 border-l border-gray-200 p-4">
        <div className="text-center text-gray-500 mt-8">
          <div className="text-4xl mb-4">⚙️</div>
          <h3 className="text-lg font-medium mb-2">Properties Panel</h3>
          <p className="text-sm">
            Select an element on the canvas to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const renderPropertiesForm = () => {
    switch (selectedElement.type) {
      case 'text':
        return (
          <TextPropertiesForm
            properties={selectedElement.properties as TextProperties}
            onUpdate={handleUpdate}
          />
        );
      case 'image':
        return (
          <ImagePropertiesForm
            properties={selectedElement.properties as ImageProperties}
            onUpdate={handleUpdate}
          />
        );
      case 'button':
        return (
          <ButtonPropertiesForm
            properties={selectedElement.properties as ButtonProperties}
            onUpdate={handleUpdate}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-80 bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-800 capitalize">
            {selectedElement.type} Properties
          </h2>
          <button
            onClick={handleDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200"
            title="Delete element"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 6h18m-2 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <p className="text-sm text-gray-600">
          Modify the properties below to customize this element
        </p>
      </div>

      {renderPropertiesForm()}

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="text-xs text-gray-500 space-y-1">
          <p><strong>ID:</strong> {selectedElement.id}</p>
          <p><strong>Position:</strong> ({selectedElement.position.x}, {selectedElement.position.y})</p>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPanel;
