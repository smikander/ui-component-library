# UI Component Library

A collection of reusable, customizable React components built with TypeScript and Tailwind CSS, with a focus on accessibility, usability and automated testing.

This project was created to explore modern frontend development, strengthen my TypeScript and Tailwind CSS skills, and gain practical experience in automated component testing.

## Preview

![Component Library](docs/overview.png)

## Live Demo

[Explore the UI Component Library](https://smikander.github.io/ui-component-library/)

## Features

- 21 reusable React components
- 524 automated component tests
- TypeScript-based component APIs
- Responsive component gallery
- Interactive component demonstrations
- Copyable source code examples
- Three color themes: Violet, Petrol and Green
- Light and dark documentation modes
- Persistent theme preferences using localStorage
- Keyboard navigation and accessibility-focused implementations
- No additional UI framework required

## Technologies

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| TypeScript | Type safety and component interfaces |
| Tailwind CSS | Styling and theme customization |
| Vite | Development environment and build tooling |
| Vitest | Automated testing |
| React Testing Library | Component and interaction testing |
| ESLint | Code quality and consistency |

## Components

### General

| Component | Description |
|---|---|
| Button | Customizable buttons with multiple variants, sizes and states |
| Badge | Labels for statuses, categories and other information |
| Card | Flexible content containers with composable sections |
| Avatar | User images with initials and fallback support |

### Forms

| Component | Description |
|---|---|
| Input | Text inputs with labels, helper text and error states |
| Textarea | Multiline text input with configurable resizing |
| Select | Native selection field with customizable options |
| Checkbox | Checkbox with indeterminate state support |
| RadioGroup | Grouped single-selection options |
| Switch | Accessible toggle control |

### Feedback

| Component | Description |
|---|---|
| Alert | Informational, success, warning and error messages |
| Toast | Dismissible notifications with configurable duration |
| Tooltip | Contextual information on hover and keyboard focus |
| Spinner | Loading indicator with multiple sizes |
| ProgressBar | Visual representation of progress |
| Skeleton | Placeholder for loading content |

### Navigation

| Component | Description |
|---|---|
| Tabs | Horizontal and vertical tab navigation |
| Accordion | Expandable and collapsible content sections |
| DropdownMenu | Interactive menu with keyboard navigation |

### Advanced

| Component | Description |
|---|---|
| Modal | Dialog with focus management and dismissal controls |
| DataTable | Generic data table with sorting, filtering and pagination |

## Component Gallery

The project includes an interactive documentation website where each component can be explored individually.

The gallery provides:

- Categorized component navigation
- Interactive examples of component variants and states
- Expandable and copyable source code examples
- Theme switching
- Responsive navigation
- Direct component links using URL hash navigation

## Themes

The component library uses shared CSS color variables and Tailwind CSS theme configuration.

Three color themes are available:

| Theme | Primary color | Accent color |
|---|---|---|
| Violet | `#392B50` | `#C09C60` |
| Petrol | `#0F6B6E` | `#C09C60` |
| Green | `#345B45` | `#A9CCB4` |

Theme preferences are saved locally and restored when the application is reopened.

The documentation website supports both light and dark modes. Component previews currently retain their light surfaces to maintain consistent presentation.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository and navigate to the project directory.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Usage Example

Components can be imported directly from the component library.

```tsx
import Button from "./components/ui/Button";
import Badge from "./components/ui/Badge";

function Example() {
    return (
        <div className="flex items-center gap-4">
            <Button
                variant="primary"
                size="md"
                onClick={() => console.log("Clicked")}
            >
                Save changes
            </Button>

            <Badge variant="success">
                Active
            </Badge>
        </div>
    );
}

export default Example;
```

## Testing and Code Quality

Automated testing has been an important part of the development process from the beginning.

The project includes 524 component tests covering areas such as:

- Component rendering
- Default properties and variants
- User interactions
- Controlled and uncontrolled component behavior
- Keyboard navigation
- Focus management
- Accessibility attributes
- Disabled and error states
- Edge cases
- Timers and asynchronous behavior
- Sorting, filtering and pagination

Run all tests:

```bash
npm run test:run
```

Run tests in watch mode:

```bash
npm run test
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Accessibility

Accessibility has been considered throughout component development.

The implementations use semantic HTML, appropriate ARIA attributes, visible keyboard focus indicators and keyboard interaction patterns where applicable.

Reduced motion preferences are respected in supported animated components.

Automated tests help verify accessibility-related behavior, but they do not replace manual accessibility testing or a comprehensive accessibility audit.

## Project Structure

```text
src/
├── components/
│   └── ui/
│       ├── Button.tsx
│       ├── Button.test.tsx
│       ├── formStyles.ts
│       └── ...
├── gallery/
│   ├── demos/
│   ├── CodePreview.tsx
│   ├── Overview.tsx
│   └── registry.ts
├── hooks/
│   └── useTheme.ts
├── test/
│   └── setup.ts
├── App.tsx
├── index.css
└── main.tsx
```

Component implementations and their corresponding tests are kept together. The documentation and demonstration layer is separated from the reusable UI components.

## Learning Objectives

This project provided an opportunity to develop practical skills in:

- TypeScript interfaces, generics and utility types
- Reusable React component architecture
- Component composition
- Tailwind CSS styling and theme configuration
- CSS custom properties
- Automated component and interaction testing
- Accessible UI development
- Keyboard and focus management
- Responsive interface design
- Technical documentation

## Future Development

Possible future improvements include:

- Full dark mode support for all components
- Expanded accessibility testing
- Additional component variants
- Automated CI workflows
- Storybook integration
- Visual regression testing
- Packaging the library for npm distribution

## About the Project

This is a personal learning and portfolio project developed through iterative implementation, AI-assisted development, manual testing and automated testing.

The goal is to combine continuous learning with practical software development and create a maintainable collection of reusable UI components.
