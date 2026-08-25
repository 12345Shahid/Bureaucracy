# The Bureaucracy Simulator (Existence License Bureau)

A high-fidelity satirical simulation of a dystopian permit application system. Built with Next.js 14, this project transforms frustrating bureaucratic tropes into a showcase of complex React state management, dynamic form generation, and unique UI/UX patterns.

## 🎯 Purpose
To demonstrate advanced multi-step form handling, conditional validation logic, and state persistence in React, all wrapped in a highly stylized Brutalist design system.

## 📸 Architecture & Workflow

```mermaid
flowchart TD
    subgraph Frontend [Next.js App Router]
        Page["Landing Page (page.tsx)"]
        FormApp["Multi-Step Form App"]
        Step["FormStep Component"]
    end
    
    subgraph Logic [State & Validation]
        State["React State (Hooks)"]
        Valid["Custom Validation Engine"]
    end
    
    Page -->|"Starts Application"| FormApp
    FormApp -->|"Renders Current Step"| Step
    Step -->|"Captures Input"| State
    State -->|"Triggers Check"| Valid
    Valid -->|Passes| FormApp
    Valid -->|Fails| Step
```

## ✨ Features

- **Dynamic Form Engine**: A robust multi-step form handling system (`FormStep.tsx`) driven entirely by React hooks.
- **The "Distance to Doom" Metric**: An intentionally backwards progress bar that counts down from 100% to 0% as you progress through the form—a deliberate UX anti-pattern for comedic effect.
- **Advanced Validation Engine**: Features highly intricate and occasionally absurd validation logic to simulate red tape.
- **Brutalist Design System**: A strict, high-contrast aesthetic that adheres to a specific thematic direction utilizing raw CSS modules.

> [!NOTE]
> *Code Style Note: You may occasionally notice unconventional or non-English variable naming conventions (e.g., `shuru_korun`, `DhapProps`) throughout my repositories. This is an intentional stylistic experiment—a personal signature that adds a layer of character to the underlying robust logic.*

## ⚙️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: CSS Modules / Global CSS
- **State Management**: React Hooks

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/12345Shahid/Bureaucracy.git
    cd Bureaucracy
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Enter the Bureau**:
    Open [http://localhost:3000](http://localhost:3000) with your browser. *No guarantees. No refunds. No hope.*

## 📜 License

This project is licensed under the MIT License.
