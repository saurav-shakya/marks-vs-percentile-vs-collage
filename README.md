# Modern Developer Portfolio

A modern, responsive developer portfolio website built with React, Vite, and Tailwind CSS. Features a clean design, dark mode support, smooth animations, and full WCAG accessibility compliance.

## 🎯 Features

- **Hero Section**: Eye-catching introduction with call-to-action buttons and featured skills
- **Projects Showcase**: Filterable project gallery with descriptions, technologies, and demo/GitHub links
- **About Section**: Detailed professional information, skills breakdown, and key statistics
- **Contact Section**: Contact form with validation and multiple ways to get in touch
- **Dark Mode**: Full dark theme support with persistent user preference
- **Responsive Design**: Mobile-first design that works seamlessly on all devices
- **Smooth Animations**: Subtle transitions and fade-in effects for better UX
- **Performance Optimized**: Lazy loading components and optimized assets
- **Accessibility**: Full WCAG 2.1 AA compliance with semantic HTML and ARIA labels

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ (v20.19.5 recommended)
- npm 8+ (v11.6.2 recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

## 📦 Build for Production

Build the optimized production bundle:
```bash
npm run build
```

The output will be in the `dist/` directory, ready to be deployed.

Preview the production build locally:
```bash
npm run preview
```

## 🛠 Development

### Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx      # Navigation header with mobile menu
│   ├── Hero.jsx        # Hero section with introduction
│   ├── About.jsx       # About section with skills and stats
│   ├── Projects.jsx    # Projects gallery with filtering
│   ├── ProjectCard.jsx # Individual project card component
│   ├── Contact.jsx     # Contact form and social links
│   ├── Footer.jsx      # Footer with links and info
│   └── ThemeToggle.jsx # Dark mode toggle button
├── pages/              # Page components (if needed)
├── hooks/              # Custom React hooks (if needed)
├── utils/              # Utility functions
├── App.jsx             # Main App component
├── App.css             # App-level styles
├── index.css           # Global styles and Tailwind directives
└── main.jsx            # React entry point
```

### Running Linting

Check code quality:
```bash
npm run lint
```

## 🎨 Customization

### Tailwind CSS Configuration

Customize colors, spacing, and animations in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',
      secondary: '#1f2937',
      accent: '#10b981',
    },
    // Add more customizations
  }
}
```

### Add Your Information

Edit components to include your personal details:
- **Hero**: Update introduction text in `Hero.jsx`
- **About**: Modify skills and experiences in `About.jsx`
- **Projects**: Add your projects in `Projects.jsx`
- **Contact**: Update contact details in `Contact.jsx`

## ♿ Accessibility

The portfolio meets WCAG 2.1 AA standards:
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance
- Focus indicators for keyboard users
- Proper heading hierarchy
- Alt text for images and icons

## 🌓 Dark Mode

Dark mode is automatically detected from system preferences and can be toggled using the button in the top-right corner. User preference is saved to local storage.

## 📱 Responsive Design

The portfolio is fully responsive:
- **Mobile**: Optimized for phones (320px and up)
- **Tablet**: Enhanced layout for tablets (768px and up)
- **Desktop**: Full-featured desktop experience (1024px and up)

## 🎭 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📈 Performance

- **Fast Development**: Instant HMR (Hot Module Replacement) with Vite
- **Optimized Build**: Minified and tree-shaken production bundle
- **Lazy Loading**: Images and components load on demand
- **Caching**: Static assets cached efficiently

### Lighthouse Scores

Target metrics:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

## 🔧 Technologies

- **React 19**: Modern UI framework with hooks
- **Vite 7**: Next-generation build tool
- **Tailwind CSS 4**: Utility-first CSS framework
- **PostCSS**: CSS processing with autoprefixer

## 📝 Code Style

The project follows these conventions:
- Functional components with React hooks
- Clear, descriptive variable names
- Proper separation of concerns
- Reusable component architecture
- ESLint for code quality

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub/GitLab
2. Connect your repository to Vercel
3. Deploy automatically on push

### Netlify

1. Build: `npm run build`
2. Publish directory: `dist/`
3. Connect to your Git repository

### Self-Hosted

```bash
npm run build
# Serve the dist/ folder with any static hosting service
```

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips & Best Practices

1. **Update Social Links**: Replace placeholder URLs in components
2. **Add Real Projects**: Replace sample projects with your own
3. **Optimize Images**: Use properly sized images for better performance
4. **Custom Domain**: Set up a custom domain for professional branding
5. **Analytics**: Add Google Analytics or similar for tracking
6. **SEO**: Update meta tags in `index.html` for better search visibility

## 🤝 Contributing

Feel free to fork this repository and customize it for your portfolio!

## 📧 Support

For issues or questions, please create an issue in the repository.

---

Made with ❤️ using React, Vite & Tailwind CSS
