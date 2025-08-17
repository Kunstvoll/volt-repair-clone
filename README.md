# Volt Repair Shop

A modern, responsive website for device repair services built with React and Vite. This project is a complete clone of [voltrepair.be](https://www.voltrepair.be/) featuring professional repair services for iPhones, iPads, MacBooks, smartphones, tablets, laptops, and game consoles.

## 🌐 Live Demo

**Live Site**: [https://kunstvoll.github.io/volt-repair-clone/](https://kunstvoll.github.io/volt-repair-clone/)

## ✨ Features

- **React Router Navigation** - Multi-page application with smooth routing
- **Responsive Design** - Mobile-first approach, works on all devices
- **Service Pages** - Dedicated pages for each repair service
- **Belgian Market Focus** - Euro pricing and Dutch/English content
- **Modern UI** - Purple gradient theme with smooth animations
- **Professional Content** - Detailed service descriptions and pricing

## 🛠️ Services Offered

- **iPhone Repair** - Screen, battery, water damage, camera repairs
- **iPad Repair** - Screen replacement, charging ports, home buttons
- **MacBook Repair** - Keyboard, screen, logic board, data recovery
- **Smartphone Repair** - Android devices, all major brands
- **Tablet Repair** - All tablet brands and models
- **Laptop & PC Repair** - Comprehensive computer repair services
- **Game Console Repair** - PlayStation, Xbox, Nintendo Switch

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/hamdi7/volt-repair-clone.git

# Navigate to project directory
cd volt-repair-clone

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run deploy     # Deploy to GitHub Pages
npm run lint       # Run ESLint
```

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx      # Navigation header
│   ├── Hero.jsx        # Hero section
│   ├── Services.jsx    # Services overview
│   ├── About.jsx       # About section
│   ├── Contact.jsx     # Contact form
│   └── Footer.jsx      # Site footer
├── pages/              # Individual service pages
│   ├── IphoneServices.jsx
│   ├── IpadServices.jsx
│   ├── MacbookServices.jsx
│   ├── SmartphoneServices.jsx
│   ├── TabletServices.jsx
│   ├── LaptopServices.jsx
│   └── GameConsoleServices.jsx
└── assets/             # Static assets
```

## 🎨 Design & Styling

- **CSS Framework**: Custom CSS with modern styling
- **Color Scheme**: Purple gradient (#667eea to #764ba2)
- **Typography**: Clean, modern fonts
- **Responsive**: Mobile-first approach
- **Animations**: Smooth hover effects and transitions

## 🚀 Deployment

The site is automatically deployed to GitHub Pages using GitHub Actions.

### Manual Deployment
```bash
npm run deploy
```

## 📱 Technologies Used

- **React 19** - UI framework
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern features
- **GitHub Pages** - Hosting platform

## 🌍 Localization

- **Primary Language**: English
- **Market Focus**: Belgian/European
- **Currency**: Euro (€)
- **Content**: Professional repair service descriptions

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Contact

For questions or support, please open an issue on GitHub.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
