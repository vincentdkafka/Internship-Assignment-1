# 🎬 Website Builder Walkthrough

This guide provides a step-by-step walkthrough of the drag-and-drop website builder features and functionality.

## 🚀 Getting Started

1. **Start the Application**
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173`

2. **Interface Overview**
   - **Left Panel**: Toolbar with draggable elements (Text, Image, Button)
   - **Center**: Canvas area where you build your website
   - **Right Panel**: Properties panel (appears when an element is selected)
   - **Top Bar**: Application title and viewport toggle
   - **Bottom Bar**: Tips and information

## 🎯 Core Features Demo

### 1. Adding Elements to Canvas

**Adding a Text Element:**
1. Locate the "Text" element in the left toolbar
2. Click and drag the text element to the canvas
3. Drop it anywhere on the white canvas area
4. The element will appear with default text "Sample Text"
5. Notice the element is automatically selected (blue outline)

**Adding an Image Element:**
1. Drag the "Image" element from toolbar to canvas
2. A placeholder image will appear (200x150px)
3. The image is automatically selected for editing

**Adding a Button Element:**
1. Drag the "Button" element from toolbar to canvas
2. A blue button with "Click Me" text appears
3. The button is automatically selected

### 2. Selecting and Editing Elements

**Selecting Elements:**
- Click on any element on the canvas to select it
- Selected elements show a blue outline and ring
- The properties panel on the right updates to show element-specific options
- Click on empty canvas area to deselect all elements

**Editing Text Properties:**
1. Select a text element
2. In the properties panel, you can modify:
   - **Content**: Change the text content
   - **Font Size**: Adjust from 8-72px
   - **Color**: Pick text color using color picker
   - **Font Weight**: Normal, Semibold, or Bold
   - **Text Align**: Left, Center, or Right
   - **Background Color**: Set background color
   - **Padding**: Add padding around text
   - **Border Radius**: Round the corners

**Editing Image Properties:**
1. Select an image element
2. Modify these properties:
   - **Image URL**: Enter a valid image URL
   - **Alt Text**: Set accessibility text
   - **Width/Height**: Resize the image (50-800px width, 50-600px height)
   - **Background Color**: Set background behind image
   - **Padding**: Add space around image
   - **Border Radius**: Round image corners

**Editing Button Properties:**
1. Select a button element
2. Customize these options:
   - **Button Text**: Change the button label
   - **Font Size**: Adjust text size (8-32px)
   - **Text Color**: Set text color
   - **Background Color**: Set button background
   - **Click Action**: Enter URL for button clicks
   - **Padding**: Adjust button padding
   - **Border Radius**: Round button corners

### 3. Moving Elements

**Repositioning Elements:**
1. Select any element on the canvas
2. Drag the element to a new position
3. Elements are constrained to canvas boundaries
4. Position coordinates are shown in properties panel

### 4. Responsive Design Preview

**Desktop View (Default):**
- Canvas shows at 1200x800px
- Full-scale preview of desktop layout
- Elements maintain their exact positions and sizes

**Mobile View:**
1. Click the "Mobile" button in the top-right viewport toggle
2. Canvas resizes to 375x667px (iPhone dimensions)
3. Canvas scales to 90% for better preview fit
4. All elements are preserved but shown in mobile context

**Switching Between Views:**
- Use the Desktop/Mobile toggle buttons
- Smooth transitions between viewport sizes
- Elements maintain their properties in both views

### 5. Element Management

**Deleting Elements:**
1. Select the element you want to delete
2. Click the red trash icon in the properties panel
3. Element is immediately removed from canvas
4. Selection is cleared automatically

**Element Information:**
- Each element shows its unique ID in the properties panel
- Current position coordinates are displayed
- Element type is shown in the panel header

## 🎨 Design Tips

### Best Practices
1. **Start with Layout**: Plan your layout before adding many elements
2. **Use Consistent Spacing**: Utilize padding and margins for visual harmony
3. **Test Responsiveness**: Always check both desktop and mobile views
4. **Color Coordination**: Use complementary colors for better visual appeal
5. **Content Hierarchy**: Use different font sizes to create visual hierarchy

### Advanced Techniques
1. **Layering**: Elements are automatically layered based on creation order
2. **Positioning**: Use the visual grid background for better alignment
3. **Styling**: Experiment with border radius for modern, rounded designs
4. **Images**: Use high-quality images with appropriate alt text for accessibility

## 🐛 Troubleshooting

### Common Issues

**Elements not dropping on canvas:**
- Make sure you're dropping within the white canvas area
- Try dragging closer to the center of the canvas

**Properties not updating:**
- Ensure the element is selected (blue outline visible)
- Try clicking the element again to re-select

**Images not loading:**
- Check that the image URL is valid and publicly accessible
- Use HTTPS URLs for better compatibility
- Placeholder will show if image fails to load

**Drag and drop not working:**
- Ensure you're clicking and holding the element before dragging
- Try dragging with a slightly longer distance before releasing

### Performance Tips
- Avoid using extremely large images (optimize for web)
- Keep element count reasonable for smooth performance
- Use browser dev tools if experiencing issues

## 🔮 Future Features Preview

The application is designed for extensibility. Planned enhancements include:
- **Undo/Redo**: Command history with Ctrl+Z/Ctrl+Y
- **Multi-select**: Select multiple elements with Shift+Click
- **Snap-to-Grid**: Automatic alignment assistance
- **Save/Load**: Persist designs to localStorage or cloud
- **Export**: Generate HTML/CSS code from your designs
- **More Elements**: Forms, videos, containers, and custom components

## 🎉 Conclusion

You now have a fully functional drag-and-drop website builder! Experiment with different combinations of elements, styles, and layouts to create unique designs. The intuitive interface makes it easy to iterate quickly and see results in real-time.

Happy building! 🎨✨
