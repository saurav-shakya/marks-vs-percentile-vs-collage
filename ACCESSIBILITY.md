# Accessibility Guidelines

This portfolio follows WCAG 2.1 AA accessibility standards.

## Key Accessibility Features

### Semantic HTML
- Proper use of HTML5 semantic elements (`<header>`, `<section>`, `<nav>`, `<footer>`)
- Meaningful heading hierarchy (h1, h2, h3)
- Proper form labeling with `<label>` elements

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Logical tab order throughout the site
- Focus indicators visible on all interactive elements
- Buttons and links properly implemented

### Screen Reader Support
- All images and icons have descriptive alt text
- ARIA labels on interactive elements
- Proper landmark roles for navigation
- Form inputs have associated labels
- Dynamic content updates announced properly

### Color Contrast
- All text meets WCAG AA contrast requirements:
  - Normal text: 4.5:1 minimum
  - Large text: 3:1 minimum
- Color is not the only indicator (icons, text, etc.)
- Dark mode maintains contrast in all color combinations

### Responsive Design
- Text is readable at 200% zoom
- No horizontal scrolling required
- Touch targets are at least 44x44 pixels
- Responsive design works at all viewport sizes

### Motion & Animation
- Animations respect `prefers-reduced-motion`
- No flashing or blinking content (≥3/second)
- Animations can be disabled if needed

### Form Accessibility
- All form fields have associated labels
- Clear error messages
- Input instructions provided when needed
- Form validation is accessible

## Testing

To test accessibility:

### Browser DevTools
1. Open Chrome DevTools → Lighthouse
2. Run accessibility audit
3. Check for issues and fix them

### Screen Readers
- Test with NVDA (Windows) or JAWS
- Test with VoiceOver (Mac) or Narrator (Windows)

### Keyboard Testing
- Navigate using Tab and Shift+Tab
- Activate buttons with Enter or Space
- Test all interactive features

### Color Contrast
- Use WebAIM Contrast Checker
- Use axe DevTools
- Use Lighthouse audits

## Component Accessibility Patterns

### Links
```jsx
<a href="#" className="hover:underline">
  Descriptive link text
</a>
```

### Buttons
```jsx
<button 
  onClick={handleClick}
  aria-label="Descriptive label"
  className="focus:outline-none focus:ring-2"
>
  Button text
</button>
```

### Form Inputs
```jsx
<label htmlFor="name">Name</label>
<input 
  id="name" 
  type="text"
  required
  aria-required="true"
  aria-label="Enter your name"
/>
```

### Navigation
```jsx
<nav aria-label="Main navigation">
  <ul>
    <li><a href="#about">About</a></li>
    <li><a href="#projects">Projects</a></li>
  </ul>
</nav>
```

## Improvements for Future Versions

1. Add skip links for keyboard navigation
2. Implement focus trap for modals (if added)
3. Add language attribute to HTML
4. Include structured data (Schema.org)
5. Implement ARIA live regions for dynamic content
6. Add breadcrumb navigation
7. Implement proper error handling with ARIA alerts

## Resources

- [WebAIM](https://webaim.org/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)

## Accessibility Audit Results

Run Lighthouse audit regularly:
```bash
npm run build
# Then use Lighthouse in DevTools on the dist/ folder
```

Target scores:
- Accessibility: 95+
- Performance: 90+
- Best Practices: 90+
- SEO: 90+
