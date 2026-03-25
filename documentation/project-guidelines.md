# React Tailwind CSS Template - Project Guidelines

This document contains the essential rules and guidelines for AI agents when generating code for projects based on this template.

## Technology Stack

### Core Technologies
- **React**: Always use the latest stable version
- **Tailwind CSS**: Always use the latest stable version
- **Language**: JavaScript only - **NO TypeScript**
- **VITE**: Use VITE as the build tool for all projects

## Project Architecture

### API Integration
- Projects must be structured to easily integrate REST data sources/APIs
- Design components and data flow with API consumption in mind
- Example: Projects should be prepared for headless CMS integration like Strapi
- Use clear separation between data fetching logic and UI components

### File Structure
- All files must have English names
- Content and text on pages can be in German
- Example: `contactPage.js` is correct, not `kontaktSeite.js`

## SEO & Performance

### Favicons
- Create favicons that are SEO-optimized
- Ensure they are readable by Google
- Include all necessary sizes and formats (favicon.ico, apple-touch-icon, etc.)
- Add proper meta tags in HTML

## Styling Guidelines

### Colors
- All colors must be defined centrally
- Use Tailwind's color configuration in `tailwind.config.js`
- Define custom color palette in the config file
- Never use hardcoded hex/rgb values directly in components

### Responsive Design
- **ALL projects must be fully responsive**
- Mobile-first approach
- Test for mobile, tablet, and desktop viewports
- Use Tailwind's responsive utilities

### Theme Support
- **ALL pages must include both dark mode and light mode**
- Implement theme switching functionality
- Use Tailwind's dark mode utilities
- Persist user's theme preference (localStorage)

## Accessibility

### Standards
- **ALL pages must follow accessibility best practices**
- Use semantic HTML elements
- Include proper ARIA labels where needed
- Ensure keyboard navigation works
- Maintain sufficient color contrast ratios
- Add alt text to all images
- Ensure focus states are visible

## Component Architecture

### Component Creation
- Create individual components when it makes sense
- Follow the principle of reusability
- Keep components focused and single-purpose
- Use props for customization
- Example: Create separate Button, Card, Modal components instead of inline code

### Component Guidelines
- Each component should have a clear responsibility
- Avoid overly complex components
- Extract repeated UI patterns into shared components
- Use composition over complex prop drilling

## Code Quality

### Best Practices
- Write clean, readable code
- Use meaningful variable and function names (in English)
- Add comments for complex logic
- Follow React best practices and hooks guidelines
- Avoid unnecessary re-renders

## Summary Checklist

Before completing a project, ensure:
- ✅ Latest React and Tailwind CSS versions
- ✅ JavaScript only (no TypeScript)
- ✅ SEO-optimized favicons
- ✅ API-ready architecture
- ✅ Fully responsive
- ✅ Centrally defined colors
- ✅ Reusable components where appropriate
- ✅ English file names
- ✅ Dark and light mode support
- ✅ Accessibility standards met
