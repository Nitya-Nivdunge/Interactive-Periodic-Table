# 🌌 Periodic Table of Elements - Interactive Web Application

An interactive, fully-featured periodic table of elements built with modern web technologies. This application provides comprehensive chemical element data with multiple viewing modes, advanced filtering, and detailed element information.

![Thumbnail](thumbnail.jpg)

## ✨ Features

### 🎨 **Interactive Visualization**
- **Traditional Diagram View**: Color-coded periodic table with accurate element positioning
- **Table View**: Spreadsheet-style display with customizable columns
- **Hover Effects**: Elements scale and glow on hover for better interaction
- **Color Coding**: 11 distinct element categories with clear visual differentiation

### 🔍 **Advanced Filtering System**
- **Category Filtering**: Filter by element type (Alkali Metals, Transition Metals, etc.)
- **State Filtering**: Filter by physical state at STP (Solid, Liquid, Gas, Synthetic)
- **Block Filtering**: Filter by electron block (s, p, d, f)
- **Multi-filter Combination**: Apply multiple filters simultaneously
- **Clear Filters Button**: One-click filter reset

### 📊 **Dynamic Data Views**
- **Switchable Layouts**: Toggle between traditional diagram and table views
- **Customizable Columns**: Select which properties to display in table view
- **Sortable Data**: Click column headers to sort ascending/descending
- **Color Mode Toggle**: Switch between category-based colors and dark mode

### 🔬 **Detailed Element Information**
- **Click for Details**: Each element opens a detailed information popup
- **Comprehensive Data**: Atomic mass, electron configuration, electronegativity, melting/boiling points, density, discovery year
- **Visual Legends**: Color-coded category reference guide
- **Basic Information Popup**: Access educational information about element classification

## 📁 Project Structure

```
Periodic Table/
├── main.html              # Main HTML structure
├── style.css              # CSS styles and layout
├── script.js              # JavaScript interactivity
├── thumbnail.jpg          # Project thumbnail (screenshot)
├── basic_info.jpg         # Element classification information
└── (images referenced in code)
```

## 🚀 Getting Started

### **Quick Start**
Simply open `main.html` in any modern web browser (Chrome, Firefox, Edge, Safari).

### **No Installation Required**
This is a completely client-side application with no dependencies or server requirements.

### **Features Breakdown**

#### **Diagram View (Default)**
![Basic Information](basic_info.jpg)

1. **Element Interaction**
   - Hover over any element to see it enlarge with a glowing effect
   - Click any element to view detailed properties in a popup window

2. **Filter Controls**
   - Use dropdown menus in the filter bar to select element categories
   - Combine multiple filters for precise element searches
   - Click "Clear Filter" to reset all filters

3. **View Toggle**
   - Use the "Diagram Structure" / "Table Structure" dropdown to switch views

#### **Table View**
1. **Column Customization**
   - Click "Select Columns ▼" to choose which properties to display
   - Available properties: Atomic Number, Symbol, Name, Atomic Mass, Atomic Radius, Electronegativity, Melting Point, Boiling Point, Density, Ionization Energy

2. **Sorting**
   - Click ↑/↓ buttons next to column headers to sort data
   - Sort by any visible column in ascending or descending order

3. **Color Modes**
   - Toggle between category-based colors and dark mode using the "Toggle Color Mode" button

#### **Element Categories**
- **Alkali Metals** - Red-orange
- **Alkaline Earth Metals** - Orange
- **Transition Metals** - Yellow
- **Post-transition Metals** - Light green
- **Metalloids** - Green
- **Other Nonmetals** - Blue
- **Halogens** - Light blue
- **Noble Gases** - Purple
- **Lanthanides** - Pink
- **Actinides** - Hot pink
- **Unknown Properties** - White

## 🛠️ Technical Implementation

### **HTML Structure**
- Semantic HTML5 elements
- Responsive grid layout using CSS Grid
- Accessible design with proper ARIA labels

### **CSS Features**
- CSS Grid for the periodic table layout (18 columns × 9 rows)
- Flexbox for filter and legend components
- CSS Variables for consistent theming
- Smooth CSS transitions and transforms
- Responsive design principles

### **JavaScript Functionality**
- **Data Management**: Complete dataset of 118 elements with 15+ properties each
- **Dynamic Rendering**: Elements positioned based on row/column coordinates
- **Event Handling**: Click, hover, and change event listeners
- **Filter Logic**: Complex multi-criteria filtering system
- **View Management**: State management for different display modes
- **Popup System**: Modal windows for detailed element information

## 📱 Responsive Design

The application is designed to work on:
- **Desktop**: Full feature set with optimal layout
- **Tablet**: Adjusted element sizing and spacing
- **Mobile**: Vertical filter layout and touch-optimized interactions

## 🔧 Customization Options

### **Modifying Element Data**
Edit the `elements` array in `script.js` to:
- Add new element properties
- Update existing data
- Modify color categories

### **Styling Customization**
Edit `style.css` to:
- Change color scheme
- Adjust element sizes
- Modify fonts and spacing
- Add animations

### **Feature Extensions**
The modular code structure makes it easy to:
- Add new filter types
- Implement search functionality
- Add export features (PDF, CSV)
- Include 3D atomic models
- Add quiz/learning modes

## 📚 Educational Value

This periodic table is ideal for:
- **Students**: Visual learning and quick reference
- **Teachers**: Classroom demonstrations and interactive lessons
- **Researchers**: Quick data lookup and comparison
- **Enthusiasts**: Exploring element properties and relationships

## 🎯 Key Technical Features

1. **No External Dependencies**: Pure HTML/CSS/JavaScript
2. **Offline Capable**: Works without internet connection
3. **Fast Performance**: Optimized rendering and minimal DOM manipulation
4. **Accessible Design**: Keyboard navigation and screen reader support
5. **Cross-browser Compatibility**: Tested on major browsers

## 🚀 Quick Commands for Development

```bash
# Open in browser (macOS)
open main.html

# Open in browser (Windows)
start main.html

# Open in browser (Linux)
xdg-open main.html
```

## 📄 License

This project is open-source and available for educational and personal use.

## 👥 Credits

- **Element Data**: Based on IUPAC standard element properties
- **Design**: Custom implementation with educational focus
- **Development**: Built with modern web standards

---

### **Need Help?**
1. Ensure you're using a modern browser (Chrome 90+, Firefox 88+, Safari 14+)
2. Check browser console for any JavaScript errors (F12 → Console)
3. Clear browser cache if layout appears broken
4. Disable browser extensions that might interfere with JavaScript

### **Future Enhancements Planned**
- [ ] Element comparison tool
- [ ] 3D atomic structure viewer
- [ ] Element quiz/test mode
- [ ] History timeline of element discovery
- [ ] Export to multiple formats
- [ ] API for external data integration

---

**Happy Exploring the Elements!** 🔬🧪⚗️
