# QR Forge - Advanced QR Code Generator

A modern, fast, and secure QR code generator built with React and Vite.

## Features

-   **Multiple Types**: Generate QR codes for URL, Text, Email, Phone, WhatsApp, and WiFi.
-   **Customization**: Change foreground/background colors, adust size, and error correction levels.
-   **Branding**: Add a logo in the center and a caption below the QR code.
-   **Privacy Focused**: All generation happens client-side. No data is sent to a server.
-   **History**: Automatically saves your generated QR codes to your browser's local storage.
-   **Sharing**: Share your QR code configuration via a unique URL.
-   **Export**: Download as PNG, SVG, or PDF.
-   **Dark Mode**: Fully supported dark/light theme.

## Project Structure

```
src/
├── components/
│   ├── Controls.jsx       # Input forms and customization controls
│   ├── QRCodePreview.jsx  # QR display and download buttons
│   ├── HistorySidebar.jsx # Sidebar showing local history
├── hooks/
│   └── useQRCode.js       # Central logic for QR state and URL syncing
├── styles/
│   ├── index.css          # Global styles and CSS variables
└── App.jsx                # Main application layout
```

## Running Locally

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## Tech Stack

-   React 18
-   Vite
-   qrcode.react (QR Generation)
-   lucide-react (Icons)
-   html-to-image (PNG Export)
-   jspdf (PDF Export)
