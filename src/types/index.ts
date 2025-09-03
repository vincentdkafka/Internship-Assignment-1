
export type ElementType = 'text' | 'image' | 'button';

export interface Position {
  x: number;
  y: number;
}


export interface BaseElementProperties {
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  padding?: number;
  margin?: number;
  width?: number;
  height?: number;
}

export interface TextProperties extends BaseElementProperties {
  content: string;
  fontSize: number;
  color: string;
  fontWeight: 'normal' | 'bold' | 'semibold';
  textAlign: 'left' | 'center' | 'right';
}


export interface ImageProperties extends BaseElementProperties {
  src: string;
  alt: string;
}


export interface ButtonProperties extends BaseElementProperties {
  text: string;
  fontSize: number;
  color: string;
  onClick?: string; 
}


export type ElementProperties = TextProperties | ImageProperties | ButtonProperties;


export interface CanvasElement {
  id: string;
  type: ElementType;
  position: Position;
  properties: ElementProperties;
  zIndex: number;
}


export type ViewportType = 'desktop' | 'mobile';

export interface AppState {
  elements: CanvasElement[];
  selectedElementId: string | null;
  viewport: ViewportType;
  canvasSize: {
    width: number;
    height: number;
  };
}

export interface DragItem {
  id: string;
  type: ElementType;
  isNew?: boolean;
}


export type ActionType = 
  | 'ADD_ELEMENT'
  | 'UPDATE_ELEMENT'
  | 'DELETE_ELEMENT'
  | 'SELECT_ELEMENT'
  | 'MOVE_ELEMENT'
  | 'SET_VIEWPORT'
  | 'CLEAR_SELECTION';

export interface Action {
  type: ActionType;
  payload?: any;
}
