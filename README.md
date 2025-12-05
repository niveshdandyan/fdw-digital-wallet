# FDW Digital Wallet & Verification App

A conceptual mobile application designed for Foreign Domestic Workers (FDW) to securely store, verify, and share their employment history and skill certifications. This application aims to build trust between employers and workers through verifiable digital credentials.

## Features

*   **Secure Wallet Interface**: Visual representation of the worker's digital identity.
*   **Trust Score & Verification**: Integrated trust scoring system with verified badges.
*   **Credential Management**: View pending and active employment/education credentials.
*   **Blockchain Integration (Simulated)**: "Verify & Add" flow simulating an interaction with a ledger (e.g., Azure Confidential Ledger).
*   **Privacy-First Sharing**: A dedicated "Share" tab allowing workers to toggle between full profile sharing and "Privacy Mode" (limited disclosure) before generating a QR code for employers.

## Technology Stack

*   **React 18**: Core UI library.
*   **TypeScript**: Type-safe development.
*   **Tailwind CSS**: Utility-first styling for the UI and mobile frame simulation.
*   **Lucide React**: Iconography.

## Project Structure

```
/
├── components/
│   └── FDWWalletApp.tsx   # Main application logic and mobile UI simulation
├── types.ts               # TypeScript interfaces (Credential, TabType)
├── App.tsx                # Root component
├── index.tsx              # Entry point
└── index.html             # HTML template
```

## Getting Started

1.  Clone the repository.
2.  Install dependencies: `npm install`
3.  Run the development server: `npm start`

## Design Notes

The application runs inside a simulated mobile device frame to better visualize the end-user experience on desktop browsers. The UI emphasizes clarity, trust (blue/green color schemes), and ease of use.
