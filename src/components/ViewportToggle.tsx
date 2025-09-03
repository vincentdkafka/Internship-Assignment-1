import React from 'react';
import { useBuilder } from '../context/BuilderContext';

const ViewportToggle: React.FC = () => {
  const { state, setViewport } = useBuilder();
  const { viewport } = state;

  return (
    <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
      <button
        onClick={() => setViewport('desktop')}
        className={`
          flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
          ${viewport === 'desktop' 
            ? 'bg-blue-500 text-white shadow-sm' 
            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }
        `}
      >
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="mr-2"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M8 21h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Desktop
      </button>
      
      <button
        onClick={() => setViewport('mobile')}
        className={`
          flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
          ${viewport === 'mobile' 
            ? 'bg-blue-500 text-white shadow-sm' 
            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }
        `}
      >
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="mr-2"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M12 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Mobile
      </button>
    </div>
  );
};

export default ViewportToggle;
