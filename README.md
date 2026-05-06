# Smart Receipt Analyzer

A modern, AI-powered web application for extracting and managing receipt data. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Intelligent Parsing**: Simulated AWS Textract integration to extract merchant names, line items, taxes, and totals from receipt images.
- **Real-time Preview**: Drag-and-drop receipt images with instant visual feedback and extraction results.
- **Financial Dashboard**: High-level overview of spending habits, including total spent, receipt count, and average values.
- **Manageable History**: Complete record of all scanned receipts with search and delete functionality.
- **Local Persistence**: Data is securely stored in `localStorage` for cross-session persistence without a backend.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Utilities**: date-fns, clsx, tailwind-merge

## AWS Architecture (Proposed Integration)

To scale this application for production, the mock service layer can be replaced with the following AWS-native architecture:

1.  **Amazon S3**: Stores the raw receipt images.
2.  **AWS Lambda**: Orchestrates the workflow. Triggered by S3 upload events.
3.  **Amazon Textract**: Perfroms the OCR and structured data extraction (AnalyzeDocument API).
4.  **Amazon DynamoDB**: Stores the extracted receipt metadata (merchant, items, totals).
5.  **Amazon API Gateway**: Exposes a RESTful API for the frontend to communicate with the Lambda functions.
6.  **Amazon Cognito**: Handles user authentication and secure access to receipts.

## Getting Started

1.  Clone the project or navigate to the directory.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Build for production:
    ```bash
    npm run build
    ```

## Project Structure

```text
src/
  ├── components/   # Reusable UI elements
  ├── pages/        # Main application views (Dashboard, Upload, History)
  ├── services/     # Business logic and mock API layers
  ├── hooks/        # Custom React hooks for state management
  ├── types/        # TypeScript interfaces and types
  └── utils/        # Helper functions and formatting utilities
```
