# Header Component

A reusable, responsive header component built with React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with responsive navigation
- **Customizable**: Flexible props for title, logo, navigation, and right content
- **Accessible**: Semantic HTML structure with proper ARIA attributes
- **Type Safe**: Full TypeScript support with exported types
- **Theme Compliant**: Uses custom color scheme with background color #010842

## Usage

```tsx
import { Header } from '../components';

const navigation = [
  { label: 'Home', href: '/', isActive: true },
  { label: 'About', href: '/about', isActive: false },
  { label: 'Services', href: '/services', isActive: false },
  { label: 'Contact', href: '/contact', isActive: false }
];

const rightContent = (
  <div className="flex items-center space-x-4">
    <button className="text-white hover:text-gray-300 text-sm font-medium">
      Login
    </button>
    <button className="bg-header-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors">
      Get Started
    </button>
  </div>
);

<Header 
  title="Hacathalon"
  navigation={navigation}
  rightContent={rightContent}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `"Your App"` | The title/brand name displayed in the header |
| `logoUrl` | `string` | `undefined` | URL of the logo image |
| `logoAlt` | `string` | `"Logo"` | Alt text for the logo image |
| `navigation` | `NavigationItem[]` | `[]` | Array of navigation items |
| `rightContent` | `React.ReactNode` | `undefined` | Content to display on the right side |
| `className` | `string` | `""` | Additional CSS classes |

## NavigationItem Type

```tsx
interface NavigationItem {
  label: string;
  href: string;
  isActive?: boolean;
}
```

## Color Scheme

The header uses a custom color scheme defined in Tailwind config:

- **Background**: `#010842` (header-bg)
- **Text**: `#ffffff` (header-text)
- **Accent**: `#4F46E5` (header-accent)

## Responsive Behavior

- **Desktop**: Full navigation visible, title displayed
- **Tablet**: Navigation hidden, title visible
- **Mobile**: Compact layout with title truncated on very small screens

## Customization

The component uses Tailwind CSS classes exclusively - no inline styles. You can customize the appearance by:

1. Modifying the Tailwind config colors
2. Updating the CSS variables in `globals.css`
3. Passing additional classes via the `className` prop

## Files

- `Header.tsx` - Main component
- `Header.types.ts` - TypeScript interfaces
- `index.ts` - Component exports
