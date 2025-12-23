# React Blog Website

A full-featured blog application built with React and Vite, featuring CRUD operations, search functionality, and localStorage persistence.

## 🚀 Features

- ✍️ **Create Blog Posts** - Intuitive form with validation
- 📖 **Read Posts** - Beautiful card layout with detailed view modal
- ✏️ **Update Posts** - Edit existing posts easily
- 🗑️ **Delete Posts** - Remove posts with confirmation
- 🔍 **Search & Filter** - Search by title, author, or content
- 💾 **Data Persistence** - All posts saved in localStorage
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- 🎨 **Modern UI** - Clean and professional interface

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Context API** - State management
- **localStorage** - Data persistence
- **Lucide React** - Icons
- **CSS3** - Styling

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:3000`

## 📝 Usage

### Creating a Post
1. Click "Create Post" in the navigation
2. Fill in the title, author, and content
3. Click "Publish Post"

### Viewing Posts
- All posts are displayed on the home page
- Click "Read More" or the post title to view full content

### Editing a Post
1. Click the edit icon (pencil) on any post card
2. Update the information
3. Click "Update Post"

### Deleting a Post
1. Click the delete icon (trash) on any post card
2. Confirm the deletion

### Searching Posts
- Use the search bar to filter posts by title, author, or content

## 📁 Project Structure
```
my-project/
├── src/
│   ├── assets/          # Static assets
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
├── public/              # Public assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # Project documentation
```

## 🎯 Key Features Implementation

### State Management
- Uses React Context API for global state
- Centralized blog post management
- Clean separation of concerns

### Data Persistence
- Automatically saves to localStorage
- Persists across browser sessions
- Handles data serialization/deserialization

### Form Validation
- Required field validation
- Real-time error messages
- User-friendly feedback

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Adaptive navigation

## 🚀 Build for Production
```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🔍 Linting
```bash
npm run lint
```

## 📄 License

MIT License - feel free to use this project for learning purposes!

## 👥 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request