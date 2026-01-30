# Application for Front-end Developer Position - Sculptique Landing Page Clone

## Project Overview

This project is a pixel-perfect clone of the [Sculptique Lymph CC Select](https://trysculptique.com/products/lymph-cc-select) landing page, developed as part of a technical skills assessment. The goal was to replicate the design and functionality of the original site with high fidelity, ensuring responsiveness and performance.

**Live Demo**: [Deploy Link if available, otherwise just remove this line]

## Key Features

- **Responsive Design**: Fully responsive layout optimized for both mobile (< 678px) and desktop (> 992px) viewports, strictly following the provided design references.
- **Complex UI Components**:
    - **Product Image System**: Custom carousel with thumbnail navigation and swipe support.
    - **Review System**: Full-featured review section with pagination, sorting (Recent, Highest, Lowest), and histogram visualization.
    - **Interactive Popups**: Nutritional Information popup with reliable scroll locking and responsive styles.
    - **Video Player**: Custom video card component with play/pause controls and overlays.
- **Pixel-Perfect Styling**: Usage of Tailwind CSS to match the exact typography (Lora, Nunito fonts), colors, and spacing of the reference site.

## Tech Stack

- **Core**: [React](https://reactjs.org/) (v18), [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/) - For fast development and optimized production builds.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - utility-first CSS framework.
- **Package Manager**: [pnpm](https://pnpm.io/)

## Getting Started

To run this project locally, please follow these steps:

### Prerequisites

- Node.js (v18 or higher recommended)
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:

    ```bash
    git clone <repository-url>
    cd sculptique-landing
    ```

2. Install dependencies:
    ```bash
    pnpm install
    ```

### Running the Application

Start the development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:5173`.

## Project Structure

```
src/
├── components/      # Reusable UI components (Hero, Reviews, etc.)
├── data/            # Mock data for reviews and products
├── hooks/           # Custom hooks (useIsMobile, scroll handlers)
├── layouts/         # Main application layout structure
├── pages/           # Page components
└── types/           # TypeScript type definitions
```

---

_Thank you for reviewing my project!_
