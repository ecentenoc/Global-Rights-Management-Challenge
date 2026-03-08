# Recklass Rekkids - Global Rights Management (GRM)

A modern React application built to determine music product availability for delivery partners based on contractual effective dates and usage rights. 

This project was developed using a strict **Test-Driven Development (TDD)** approach to ensure high reliability in the core business logic.

## **🚀 Tech Stack & Architecture**

- **Build Tool:** [Vite](https://vitejs.dev/) - Chosen for its lightning-fast HMR and optimized build process.
- **Framework:** React 18 with **TypeScript** - Ensures type safety across the domain model and UI components.
- **State Management:** [Zustand](https://github.com/pmndrs/zustand) - A lightweight, unopinionated state manager. It decouples the business logic from the React component tree, making the logic highly testable.
- **Styling:** Bootstrap 5 & pure CSS - Provides a clean, accessible, and responsive enterprise-grade UI without the bloat of heavy component libraries.
- **Testing:** [Vitest](https://vitest.dev/) & React Testing Library - Provides a fast, Jest-compatible testing environment for both pure functions and DOM interactions.

## **🧠 Architectural Decisions**

1. **Separation of Concerns:** The core business rules (date comparisons, license filtering) are written as pure TypeScript functions (src/helpers/queryEngine.ts) entirely separate from the UI layer.  
2. **Distribution Logic:** The system cross-references TrackLicense objects against PlatformRequirements to ensure tracks are only distributed in the specific formats (streaming or digital download) required by the target platform.  
3. **Data Ingestion:** The ingestion layer (ingestionEngine.ts) strictly validates YYYY-MM-DD formats and pipe-delimited columns before allowing data into the application state.  
4. **Verbose Integration Testing:** The test suite includes specific scenarios that output visual data tables to the terminal, allowing for immediate manual verification of the query engine's results.

## **⚙️ Setup & Installation**

**Prerequisites:** Ensure you have Node.js (v18+ recommended) installed.

1. Clone or extract the repository.
2. Open your terminal in the project root folder.
3. Install the dependencies:
    ```bash
    npm install
4. Start the local development server:
    ```bash
    npm run dev
5. Open your browser and navigate to the URL provided in the terminal (typically http://localhost:5173).

## **🧪 Testing (TDD Approach)**
The core requirement of this application was to utilize a TDD approach. The test suite covers the data parsers, the search engine logic, and the UI container behaviors.

To run the automated test suite, execute:

    npx vitest


(Note: This command runs vitest run \--reporter=verbose which will display the detailed console tables for the three core business scenarios.)

## **📋 Scenario Validation**
The file (src/test/challengeScenarios.test.ts) contains an integration suite specifically designed to verify the requirements provided in the challenge PDF. It utilizes the full dataset to confirm:
- **Scenario 1:** ITunes distribution on 2012-03-01.
- **Scenario 2:** YouTube distribution on 2012-12-27.
- **Scenario 3:** YouTube distribution on 2012-04-01.


## **📖 Usage Instructions**

1. Navigate to the **Upload** page.  
2. Upload your Track License and Platform Requirement .txt files.  
3. Click **Ingest Data**. A success message will appear if the data is valid.  
4. Navigate to the **Search** page.  
5. Enter a **Target Platform** (e.g., YouTube, ITunes).  
6. Select a **Query Date**.  
7. Click **Search** to view the grid of active licenses that match the platform's required delivery format.