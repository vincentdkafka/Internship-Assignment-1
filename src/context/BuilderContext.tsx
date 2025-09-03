import React, { createContext, useContext, useReducer, type ReactNode,  } from 'react';
import type { AppState, Action, CanvasElement, ElementType, Position, ElementProperties } from '../types';


const getDefaultProperties = (type: ElementType): ElementProperties => {
  switch (type) {
    case 'text':
      return {
        content: 'Sample Text',
        fontSize: 16,
        color: '#000000',
        fontWeight: 'normal',
        textAlign: 'left',
        backgroundColor: 'transparent',
        padding: 8,
        borderRadius: 0,
      };
    case 'image':
      return {
        src: 'https://via.placeholder.com/200x150/cccccc/666666?text=Image',
        alt: 'Placeholder image',
        backgroundColor: 'transparent',
        width: 200,
        height: 150,
        borderRadius: 0,
      };
    case 'button':
      return {
        text: 'Click Me',
        fontSize: 14,
        color: '#ffffff',
        backgroundColor: '#3b82f6',
        padding: 12,
        borderRadius: 6,
        onClick: '',
      };
    default:
      return {} as ElementProperties;
  }
};

// Initial state
const initialState: AppState = {
  elements: [],
  selectedElementId: null,
  viewport: 'desktop',
  canvasSize: {
    width: 1200,
    height: 800,
  },
};

// Reducer function
const builderReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'ADD_ELEMENT': {
      const { type, position } = action.payload;
      const newElement: CanvasElement = {
        id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type,
        position,
        properties: getDefaultProperties(type),
        zIndex: state.elements.length,
      };
      return {
        ...state,
        elements: [...state.elements, newElement],
        selectedElementId: newElement.id,
      };
    }
    
    case 'UPDATE_ELEMENT': {
      const { id, properties } = action.payload;
      return {
        ...state,
        elements: state.elements.map(element =>
          element.id === id
            ? { ...element, properties: { ...element.properties, ...properties } }
            : element
        ),
      };
    }
    
    case 'DELETE_ELEMENT': {
      const { id } = action.payload;
      return {
        ...state,
        elements: state.elements.filter(element => element.id !== id),
        selectedElementId: state.selectedElementId === id ? null : state.selectedElementId,
      };
    }
    
    case 'SELECT_ELEMENT': {
      const { id } = action.payload;
      return {
        ...state,
        selectedElementId: id,
      };
    }
    
    case 'MOVE_ELEMENT': {
      const { id, position } = action.payload;
      return {
        ...state,
        elements: state.elements.map(element =>
          element.id === id
            ? { ...element, position }
            : element
        ),
      };
    }
    
    case 'SET_VIEWPORT': {
      const { viewport } = action.payload;
      return {
        ...state,
        viewport,
        canvasSize: viewport === 'desktop' 
          ? { width: 1200, height: 800 }
          : { width: 375, height: 667 },
      };
    }
    
    case 'CLEAR_SELECTION': {
      return {
        ...state,
        selectedElementId: null,
      };
    }
    
    default:
      return state;
  }
};


interface BuilderContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  addElement: (type: ElementType, position: Position) => void;
  updateElement: (id: string, properties: Partial<ElementProperties>) => void;
  deleteElement: (id: string) => void;
  selectElement: (id: string | null) => void;
  moveElement: (id: string, position: Position) => void;
  setViewport: (viewport: 'desktop' | 'mobile') => void;
  getSelectedElement: () => CanvasElement | null;
}


const BuilderContext = createContext<BuilderContextType | undefined>(undefined);


interface BuilderProviderProps {
  children: ReactNode;
}

export const BuilderProvider: React.FC<BuilderProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(builderReducer, initialState);

  const addElement = (type: ElementType, position: Position) => {
    dispatch({ type: 'ADD_ELEMENT', payload: { type, position } });
  };

  const updateElement = (id: string, properties: Partial<ElementProperties>) => {
    dispatch({ type: 'UPDATE_ELEMENT', payload: { id, properties } });
  };

  const deleteElement = (id: string) => {
    dispatch({ type: 'DELETE_ELEMENT', payload: { id } });
  };

  const selectElement = (id: string | null) => {
    if (id) {
      dispatch({ type: 'SELECT_ELEMENT', payload: { id } });
    } else {
      dispatch({ type: 'CLEAR_SELECTION' });
    }
  };

  const moveElement = (id: string, position: Position) => {
    dispatch({ type: 'MOVE_ELEMENT', payload: { id, position } });
  };

  const setViewport = (viewport: 'desktop' | 'mobile') => {
    dispatch({ type: 'SET_VIEWPORT', payload: { viewport } });
  };

  const getSelectedElement = (): CanvasElement | null => {
    return state.elements.find(element => element.id === state.selectedElementId) || null;
  };

  const value: BuilderContextType = {
    state,
    dispatch,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    moveElement,
    setViewport,
    getSelectedElement,
  };

  return (
    <BuilderContext.Provider value={value}>
      {children}
    </BuilderContext.Provider>
  );
};


export const useBuilder = (): BuilderContextType => {
  const context = useContext(BuilderContext);
  if (context === undefined) {
    throw new Error('useBuilder must be used within a BuilderProvider');
  }
  return context;
};
