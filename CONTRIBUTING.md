# Contributing to Your Portfolio

Guidelines for maintaining and extending your portfolio project.

## Development Workflow

### Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173/`
   - Changes will automatically reload (HMR)

### Code Quality

Before committing, ensure code quality:

```bash
# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Component Development

### Creating New Components

1. **Create component file** in `src/components/`
2. **Use functional components** with React hooks
3. **Add PropTypes** or TypeScript interfaces
4. **Include JSDoc comments** for complex logic

### Component Template

```jsx
/**
 * ComponentName - Brief description
 * @param {Object} props - Component props
 * @returns {JSX.Element}
 */
export default function ComponentName({ prop1, prop2 }) {
  return (
    <div className="component-name">
      {/* Component content */}
    </div>
  )
}
```

### Styling Guidelines

- Use Tailwind CSS utility classes
- Use `@apply` directive for component-level styles in `index.css`
- Follow the existing color scheme
- Ensure dark mode support with `dark:` prefix

### Example Styled Component

```jsx
<div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
  {/* Content */}
</div>
```

## Accessibility Standards

All components must meet WCAG 2.1 AA standards:

### Checklist

- [ ] Semantic HTML used
- [ ] ARIA labels added for interactive elements
- [ ] Keyboard navigation tested
- [ ] Color contrast verified (4.5:1 minimum)
- [ ] Form inputs have associated labels
- [ ] Error messages are descriptive
- [ ] Focus indicators visible

### Testing Accessibility

```bash
# Run Lighthouse audit in Chrome DevTools
# Check accessibility score (target: 95+)

# Test keyboard navigation
# Tab through all interactive elements

# Test with screen reader
# NVDA (Windows) or VoiceOver (Mac)
```

## Performance Optimization

### Bundle Analysis

```bash
npm run build
# Check dist/ folder size
# Target: <200KB gzipped total
```

### Optimization Tips

1. **Code Splitting**: Use dynamic imports for large components
2. **Image Optimization**: Use modern formats (WebP)
3. **Lazy Loading**: Defer non-critical resources
4. **Caching**: Leverage browser caching
5. **Minification**: Vite handles this automatically

## Git Workflow

### Branch Naming

- `feat-feature-name` - New features
- `fix-bug-description` - Bug fixes
- `refactor-change-description` - Code refactoring
- `docs-change-description` - Documentation updates

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add contact form validation
fix: resolve dark mode toggle issue
docs: update accessibility guidelines
refactor: optimize Hero component rendering
```

### Pull Request Process

1. Create feature branch from `main`
2. Make changes and commit regularly
3. Run linter: `npm run lint`
4. Build: `npm run build`
5. Test locally: `npm run preview`
6. Create pull request with description
7. Address review feedback
8. Merge when approved

## Testing

### Manual Testing Checklist

- [ ] Test on desktop (Chrome, Firefox, Safari, Edge)
- [ ] Test on tablet (iPad, Android tablet)
- [ ] Test on mobile (iPhone, Android phone)
- [ ] Test dark mode toggle
- [ ] Test responsive design at all breakpoints
- [ ] Test keyboard navigation
- [ ] Test form validation
- [ ] Test all links work
- [ ] Check Lighthouse scores

### Responsive Testing Breakpoints

- Mobile: 320px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px+

## Documentation

### Keep These Updated

- `README.md` - Project overview and setup
- `ACCESSIBILITY.md` - Accessibility features
- `DEPLOYMENT.md` - Deployment instructions
- `CONTRIBUTING.md` - This file

### Commenting

Add comments for complex logic:

```jsx
// Capitalize first letter of each word
const capitalizeWords = (str) => {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
```

## Updating Dependencies

### Check for Updates

```bash
npm outdated
```

### Update All Dependencies

```bash
npm update
```

### Update Specific Package

```bash
npm install <package-name>@latest
```

### Security Audit

```bash
npm audit
npm audit fix
```

## Troubleshooting

### Build Fails

1. Clear node_modules: `rm -rf node_modules package-lock.json`
2. Reinstall: `npm install`
3. Rebuild: `npm run build`
4. Check console for specific error

### Hot Module Replacement (HMR) Not Working

1. Refresh browser manually
2. Restart dev server: Stop with Ctrl+C, run `npm run dev`
3. Check file was saved correctly

### Styling Not Applying

1. Verify class names are correct
2. Check Tailwind config includes correct paths
3. Rebuild CSS: `npm run build`
4. Clear browser cache

## Project Standards

### Code Organization

```
src/
├── components/          # Reusable components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── App.jsx             # Main component
├── index.css           # Global styles
└── main.jsx            # Entry point
```

### File Naming

- Components: `ComponentName.jsx` (PascalCase)
- Utilities: `utility-name.js` (kebab-case)
- CSS files: `style-name.css` (kebab-case)

### Variable Naming

```jsx
// Good
const isLoading = true
const userCount = 5
const handleClick = () => {}

// Avoid
const loading = true
const uc = 5
const onClick = () => {}
```

## Performance Checklist

- [ ] No console.log statements in production
- [ ] No unused imports or variables
- [ ] CSS is minimized
- [ ] JavaScript is minified
- [ ] Images are optimized
- [ ] Bundle size is reasonable
- [ ] Lighthouse scores all 90+

## Security Best Practices

- [ ] No sensitive data in environment variables (use .env.local)
- [ ] No hardcoded API keys
- [ ] Validate form inputs
- [ ] Use HTTPS for production
- [ ] Keep dependencies updated
- [ ] Sanitize any user input

## Need Help?

- Check existing components for examples
- Read React documentation
- Review Tailwind CSS docs
- Check accessibility guidelines in ACCESSIBILITY.md
- Refer to deployment guide in DEPLOYMENT.md

---

Thank you for contributing to this project!
