import React from 'react';
import { BuilderProvider } from './context/BuilderContext';
import DragDropProvider from './components/DragDropProvider';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import ViewportToggle from './components/ViewportToggle';

const App: React.FC = () => {
  return (
    <BuilderProvider>
      <DragDropProvider>
        <div className="h-screen flex flex-col bg-gray-100">
          
          <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <h1 className="text-2xl font-bold text-gray-900 mr-8">
                          🎨 Website Builder
                        </h1>
                      <p className="text-sm text-gray-600">
                        Drag elements from the toolbar to build your website
                      </p>
                </div>
              <ViewportToggle />
            </div>
          </header>

        
          <div className="flex-1 flex overflow-hidden">
            
            <Toolbar />
            
            <div className="flex-1 relative" data-canvas="true">
              <Canvas />
            </div>
            
            
            <PropertiesPanel />
          </div>

          
          <footer className="bg-white border-t border-gray-200 px-6 py-3">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center space-x-4">
                <span> Tip: Click elements to edit properties</span>
                <span>•</span>
                <span>🔄 Use the viewport toggle to preview responsiveness</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Built by Harsh Kurware with React + TypeScript</span>
              </div>
            </div>
          </footer>
        </div>
      </DragDropProvider>
    </BuilderProvider>
  );
};

export default App;