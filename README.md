# 🎨 Drag-and-Drop Website Builder

A modern, intuitive drag-and-drop website builder built with React, TypeScript, and Vite. This application reimagines form-based website builders by providing a visual, interactive canvas where users can drag elements, position them freely, and edit properties in real-time.

## ✨ Features

### 🎯 Core Functionality
- **Drag-and-Drop Interface**: Intuitive drag-and-drop from toolbar to canvas
- **Real-time Property Editing**: Click elements to edit properties with react-hook-form
- **Responsive Design Preview**: Toggle between desktop and mobile viewports
- **Element Management**: Add, move, select, and delete elements with ease

### 🧩 Supported Elements
- **Text Elements**: Customizable content, font size, color, alignment, and styling
- **Image Elements**: URL-based images with size and styling controls
- **Button Elements**: Interactive buttons with text, colors, and click actions

### 🎨 User Experience
- **Visual Selection**: Selected elements are highlighted with blue outlines
- **Smooth Animations**: Hover effects and transitions for better interaction
- **Grid Background**: Optional visual grid for better alignment
- **Drop Zone Feedback**: Visual indicators when dragging elements

### 📱 Responsive Design
- **Viewport Toggle**: Switch between desktop (1200x800) and mobile (375x667) views
- **Automatic Scaling**: Mobile view includes visual scaling for better preview
- **TailwindCSS Integration**: Responsive utilities and modern styling

## 🏗️ Architecture

### Component Structure
```
src/
├── types/
│   └── index.ts              # TypeScript interfaces and types
├── context/
│   └── BuilderContext.tsx    # Global state management with React Context
├── components/
│   ├── elements/
│   │   ├── TextElement.tsx   # Text element component
│   │   ├── ImageElement.tsx  # Image element component
│   │   ├── ButtonElement.tsx # Button element component
│   │   └── index.ts         # Element exports
│   ├── Toolbar.tsx          # Draggable elements toolbar
│   ├── Canvas.tsx           # Main canvas with drop zones
│   ├── PropertiesPanel.tsx  # Element property editor
│   ├── ViewportToggle.tsx   # Desktop/mobile toggle
│   └── DragDropProvider.tsx # Drag-and-drop logic wrapper
└── App.tsx                  # Main application component
```

### State Management
The application uses React Context (`BuilderContext`) for global state management with the following structure:

```typescript
interface AppState {
  elements: CanvasElement[];     // Array of canvas elements
  selectedElementId: string | null; // Currently selected element
  viewport: 'desktop' | 'mobile';   // Current viewport mode
  canvasSize: { width: number; height: number }; // Canvas dimensions
}
```

### Element Data Structure
Each canvas element follows this structure:

```typescript
interface CanvasElement {
  id: string;           // Unique identifier
  type: ElementType;    // 'text' | 'image' | 'button'
  position: Position;   // { x: number, y: number }
  properties: ElementProperties; // Type-specific properties
  zIndex: number;       // Stacking order
}
```

## 🔄 Drag-and-Drop Flow

### 1. Dragging from Toolbar
- Elements in the toolbar are wrapped with `useDraggable` from @dnd-kit/core
- Each draggable item has `isNew: true` in its data
- Drag sensors are configured for optimal touch and mouse interaction

### 2. Canvas Drop Zone
- Canvas uses `useDroppable` with id 'canvas'
- Visual feedback shows drop zones and hover states
- Position calculation accounts for canvas boundaries

### 3. Element Positioning
- New elements: Position calculated from drop coordinates
- Existing elements: Position updated based on drag delta
- Boundary checking ensures elements stay within canvas

### 4. State Updates
- New elements trigger `ADD_ELEMENT` action with default properties
- Element moves trigger `MOVE_ELEMENT` action with new position
- Selection triggers `SELECT_ELEMENT` action for property editing

## 🎛️ Property Management

### Form Integration
- Uses `react-hook-form` for efficient form handling
- Real-time updates with `watch()` for immediate visual feedback
- Type-safe forms with TypeScript interfaces

### Property Types
- **Text Properties**: content, fontSize, color, fontWeight, textAlign, styling
- **Image Properties**: src, alt, dimensions, styling
- **Button Properties**: text, fontSize, colors, onClick action, styling
- **Common Properties**: backgroundColor, borders, padding, margins

### Real-time Updates
Properties are updated immediately as users interact with form controls, providing instant visual feedback on the canvas.

## 📱 Responsive Implementation

### Viewport Management
- Desktop: 1200x800px canvas with full-scale preview
- Mobile: 375x667px canvas with 90% scale for better fit
- Smooth transitions between viewport modes

### TailwindCSS Integration
- Responsive utilities for breakpoint-specific styling
- Modern color palette and spacing system
- Consistent design tokens across components

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd website-builder

# Install dependencies
npm install

# Start development server
npm run dev
```

### Dependencies
```json
{
  "@dnd-kit/core": "^6.3.1",        // Drag-and-drop functionality
  "@dnd-kit/sortable": "^10.0.0",   // Additional drag-and-drop utilities
  "react-hook-form": "^7.62.0",     // Form management
  "tailwindcss": "^4.1.12",         // Styling framework
  "react": "^19.1.1",               // React framework
  "typescript": "~5.8.3"            // TypeScript support
}
```

## 🎮 Usage Guide

### Basic Workflow
1. **Add Elements**: Drag elements from the left toolbar to the canvas
2. **Position Elements**: Drag elements around the canvas to reposition them
3. **Edit Properties**: Click elements to select them and edit properties in the right panel
4. **Preview Responsive**: Use the viewport toggle to see mobile vs desktop views
5. **Delete Elements**: Use the delete button in the properties panel

### Keyboard Shortcuts
- Click outside elements to deselect
- Delete key while element is selected (future enhancement)

### Tips for Best Results
- Use the grid background as a visual guide for alignment
- Preview in both desktop and mobile modes before finalizing
- Utilize the properties panel for precise styling control

## 🔮 Future Enhancements

### Planned Features
- **Snap-to-Grid**: Automatic alignment assistance
- **Undo/Redo**: Action history with keyboard shortcuts
- **Multi-select**: Select and move multiple elements
- **Save/Load**: Persist layouts to localStorage or cloud
- **More Elements**: Forms, videos, containers, and custom components
- **Export**: Generate HTML/CSS code from designs
- **Templates**: Pre-built layouts and component libraries

### Extensibility
The architecture is designed for easy extension:
- Add new element types by extending `ElementType` and creating new components
- Implement new property types by extending the properties interfaces
- Add new actions to the state reducer for additional functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/) and [TypeScript](https://www.typescriptlang.org/)
- Drag-and-drop powered by [@dnd-kit](https://dndkit.com/)
- Forms managed with [React Hook Form](https://react-hook-form.com/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Bundled with [Vite](https://vitejs.dev/)

---

**Happy Building! 🎨✨**