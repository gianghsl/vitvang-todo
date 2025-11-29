# Pixel Art UI Style Guide

This document outlines the color palette, typography, and component styling for creating a pixel art UI in this project.

## Color Palette

The color palette is defined in `src/styles/globals.css` using CSS variables.

### Light Mode Colors

| Variable | HSL Value | Description |
| :--- | :--- | :--- |
| `--color-background` | `0 0% 100%` | Main background color |
| `--color-foreground` | `222.2 84% 4.9%` | Main text color |
| `--color-primary` | `221.2 83.2% 53.3%` | Primary action color (buttons, links) |
| `--color-secondary` | `210 40% 96%` | Secondary element color |
| `--color-destructive` | `0 84.2% 60.2%` | Destructive action color (delete) |
| `--color-border` | `214.3 31.8% 91.4%` | Border color for elements |

### Dark Mode Colors

| Variable | HSL Value | Description |
| :--- | :--- | :--- |
| `--color-background` | `222.2 84% 4.9%` | Main background color |
| `--color-foreground` | `210 40% 98%` | Main text color |
| `--color-primary` | `217.2 91.2% 59.8%` | Primary action color |
| `--color-secondary` | `217.2 32.6% 17.5%` | Secondary element color |
| `--color-destructive` | `0 62.8% 30.6%` | Destructive action color |
| `--color-border` | `217.2 32.6% 17.5%` | Border color for elements |

## Typography

- **Pixel Art Font:** Use the `.pixel-font` class for a monospace, pixelated feel. This class applies `font-family: 'Courier New', monospace;` and `letter-spacing: 0.05em;`.
- **Standard Font:** For non-pixelated text, the default `sans` and `mono` font families from `tailwind.config.js` are used.

## Component Styling

The following utility classes from `src/styles/globals.css` should be used to create a pixel art aesthetic.

### Borders

- `.pixel-border`: A thick, 4px solid border.
- `.pixel-border-2`: A thinner, 2px solid border.
- `.pixel-border-b-2`, `.pixel-border-t-2`, `.pixel-border-l-2`, `.pixel-border-r-2`: 2px borders for specific sides.

### Shadows

- `.pixel-shadow`: A 4px offset box shadow for a simple, hard-edged shadow.
- `.pixel-shadow-lg`: A larger, 8px offset box shadow.

### Corners

- `.pixel-corners`: Creates a clipped, pixelated corner effect.
- `.pixel-corners-sm`: A smaller version of the clipped corner effect.

### Buttons

- Use the `.pixel-button` class for buttons. It provides a hover effect with a transform and a change in box-shadow, and an active state that simulates the button being pressed.

### Cards and Containers

- `.pixel-card`: A container with a thick border and a large shadow.
- `.pixel-bg`: A repeating background pattern that gives a retro, textured feel.

### Inputs

- `.pixel-input`: An input field with a 3px solid border and the pixel art font.

### Image Rendering

- All pixel art components use `image-rendering: pixelated;` to ensure crisp, sharp edges without anti-aliasing, which is crucial for the pixel art look.

## Usage Example

Here's an example of how to combine these classes to create a pixel art button:

```html
<button class="pixel-button pixel-border bg-primary text-primary-foreground p-4">
  Click Me
</button>
```
