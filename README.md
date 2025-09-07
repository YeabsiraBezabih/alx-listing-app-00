# ALX Listing App

A modern Airbnb clone built with Next.js, TypeScript, and TailwindCSS. This project provides a solid foundation for building a property listing platform with reusable components and a scalable architecture.

## 🎯 Project Goals

The ALX Listing App aims to create a comprehensive property listing platform that allows users to:
- Browse and search for properties
- View detailed property information
- Book properties for specific dates
- Manage user profiles and preferences
- Provide a seamless, responsive user experience

## 🚀 Tech Stack

- **Framework**: Next.js 13+ (Pages Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Linting**: ESLint
- **Package Manager**: npm

## 📁 Project Structure

```
alx-listing-app/
├── components/           # Reusable React components
│   └── common/          # Common UI components
│       ├── Card.tsx     # Property card component
│       └── Button.tsx   # Reusable button component
├── constants/           # Application constants and configuration
│   └── index.ts        # Centralized constants
├── interfaces/          # TypeScript type definitions
│   └── index.ts        # Component and data interfaces
├── pages/              # Next.js pages (Pages Router)
│   ├── _app.tsx        # App wrapper with global styles
│   └── index.tsx       # Home page
├── public/             # Static assets
│   └── assets/         # Images, icons, and other assets
├── styles/             # Global styles
│   └── globals.css     # TailwindCSS imports and global styles
├── tailwind.config.js  # TailwindCSS configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies and scripts
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 16+ installed locally
- npm or yarn package manager
- A modern text editor (VS Code recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd alx-listing-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks

## 🧩 Components

### Card Component
A reusable card component for displaying property information with support for:
- Property images
- Title and description
- Price display
- Location information
- Rating display
- Custom content via children

### Button Component
A versatile button component with multiple variants:
- **Primary**: Main action buttons (blue background)
- **Secondary**: Secondary actions (gray background)
- **Outline**: Outlined buttons with transparent background
- **Ghost**: Minimal buttons with hover effects

## 🎨 Styling

The project uses TailwindCSS for styling with a clean, minimal configuration. The design system includes:
- Consistent color palette
- Responsive design patterns
- Hover and focus states
- Smooth transitions and animations

## 📝 TypeScript Integration

The project is fully typed with TypeScript interfaces for:
- Component props (`CardProps`, `ButtonProps`)
- Data models (`Property`, `Host`)
- Application constants and configuration

## 🔧 Configuration

### TailwindCSS
The TailwindCSS configuration is optimized for the Pages Router with content paths:
```javascript
content: [
  './pages/**/*.{ts,tsx}',
  './components/**/*.{js,ts,jsx,tsx}',
]
```

### TypeScript
Strict TypeScript configuration with path mapping for clean imports using the `@/` alias.

## 🚀 Deployment

The application can be deployed to any platform that supports Next.js:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Any Node.js hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the ALX curriculum and is for educational purposes.

## 🎓 Learning Objectives

By working with this project, you will gain experience in:
- Modern React development with Next.js
- TypeScript for type safety and better developer experience
- TailwindCSS for rapid UI development
- Component-based architecture
- Project organization and best practices
- Responsive design principles

---

**Happy Coding!** 🚀