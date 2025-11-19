# Nexus CTF

A sleek, immersive cybersecurity training platform with a real-time visual leaderboard and integrated hacking tools.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Kenzaotto/nexus-ctf)

Nexus CTF is a sleek, immersive cybersecurity training platform designed with a 'hackerspace terminal-chic' aesthetic. It provides a gamified environment where users can solve Capture The Flag (CTF) challenges across various categories like Cryptography, Forensics, and Web Exploitation. The core experience revolves around a real-time, visually dynamic leaderboard that displays user progress as an interactive line graph, fostering a competitive spirit. The application features a simple, thematic authentication system, a clean dashboard for navigating challenges, and an admin panel for creating and managing content. A unique integrated 'Hacker's Toolkit', inspired by CyberChef, allows users to perform common data manipulations directly within the challenge interface, creating a seamless and fluid problem-solving experience.

## Table of Contents

- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Development](#development)
- [Deployment](#deployment)
- [License](#license)

## Key Features

- **Immersive Terminal-Chic UI**: A dark-themed, visually stunning interface with neon accents and particle animations.
- **Thematic Authentication**: Simple and secure PIN-based login and registration flow.
- **Real-Time Visual Leaderboard**: An interactive line graph showcasing user points over time, updated dynamically.
- **CTF Challenge System**: A complete gameplay loop for admins to create challenges and for users to solve them by submitting flags.
- **Integrated Hacker's Toolkit**: A built-in set of tools inspired by CyberChef for on-the-fly data manipulation.
- **Responsive Design**: Flawless user experience across all devices, from mobile to desktop.

## Technology Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Backend**: Hono on Cloudflare Workers
- **State Management**: Zustand
- **Data Visualization**: Recharts
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod for validation
- **Icons**: Lucide React

## Project Structure

This project is structured as a monorepo-style application within a single repository.

- `src/`: Contains the entire React frontend application, including pages, components, hooks, and utility functions.
- `worker/`: Contains the Hono backend application that runs on Cloudflare Workers. This includes API routes and entity definitions for data persistence.
- `shared/`: Contains shared TypeScript types and interfaces used by both the frontend and the backend to ensure type safety.

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine.
- A [Cloudflare account](https://dash.cloudflare.com/sign-up).
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) installed and authenticated.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd nexus-ctf
    ```

2.  **Install dependencies:**
    This project uses Bun for package management.
    ```bash
    bun install
    ```

## Development

To start the local development server, which runs both the Vite frontend and the Wrangler server for the backend worker, run:

```bash
bun run dev
```

- The frontend will be accessible at `http://localhost:3000`.
- The backend API will be running locally, and the frontend is pre-configured to proxy API requests to it.
- Changes to both frontend and backend code will trigger hot-reloading.

## Deployment

This project is configured for seamless deployment to Cloudflare Pages and Workers.

1.  **Build the project:**
    This command bundles the frontend and the worker for production.
    ```bash
    bun run build
    ```

2.  **Deploy to Cloudflare:**
    Run the deploy script to publish your application.
    ```bash
    bun run deploy
    ```

Alternatively, you can deploy directly from your GitHub repository using the button below.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Kenzaotto/nexus-ctf)

## License

This project is licensed under the MIT License. See the `LICENSE` file for more details.