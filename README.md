Playwright QA Automation Practice

A comprehensive QA Automation & Junior SDET portfolio repository demonstrating end-to-end (E2E) web automation, API testing, manual test design, and AI-assisted testing using Playwright, TypeScript, Postman, and Playwright MCP.

🛠️ Tech Stack

Web Automation: Playwright + TypeScript (Page Object Model)

API Testing: Postman (Collections, Variables, Assertions) & Playwright request API

AI-Assisted Testing: Playwright MCP (@playwright/mcp), GitHub Copilot / AI coding assistants

Manual Testing & Defect Tracking: Google Sheets (Test Cases & Summary Dashboard), JIRA (Agile/Scrum)

Target Applications: SauceDemo, The Internet, JSONPlaceholder

📂 Project Structure

playwright-qa-practice/
├── manual-tests/          # Exported Manual Test Cases (SauceDemo: Login, Cart, Checkout)
├── postman/               # Exported Postman API collection (GET, POST, PUT, PATCH, DELETE)
├── pages/                 # Page Object Model (POM) classes
│   ├── LoginPage.ts
│   └── InventoryPage.ts
├── tests/                 # Automated test specs
│   ├── login-locators.spec.ts
│   ├── interactions.spec.ts
│   ├── saucedemo-e2e.spec.ts
│   ├── saucedemo-pom.spec.ts
│   ├── saucedemo-sort.spec.ts   # Drafted with Playwright MCP & human-reviewed
│   └── api.spec.ts
├── playwright.config.ts   # Playwright configuration (traces, reports, projects)
└── package.json

✅ What's Covered

1. Web UI Automation (Playwright + TypeScript)

Locators & Auto-Waiting: Role-based (getByRole), label, placeholder, and CSS locators.

Web Interactions: Dropdowns, checkboxes, forms, and JavaScript alert handling.

Assertions: URL, title, visibility, text, and state assertions.

Page Object Model (POM): Modular page classes for maintainability and clean test specs.

Debugging: HTML test reports and Playwright Trace Viewer.

2. API Testing

Postman Collection: Covers GET, POST, PUT, PATCH, DELETE, and negative 404 checks with collection variables and post-response JavaScript assertions.

Playwright API Tests: Direct REST API checks (GET / POST) using the Playwright request fixture.

3. Manual Testing & JIRA

15 Executed Test Cases for SauceDemo (Login, Cart, Checkout) including a real $0.00 empty-cart checkout bug.

Agile/Scrum Workflow: Logged 5 real bugs from saucedemo.com (problem_user) in a JIRA Scrum board with steps to reproduce, expected vs. actual results, priority, and screenshots.

4. AI in QA

Playwright MCP: Used @playwright/mcp to inspect accessibility snapshots, navigate saucedemo.com, and draft saucedemo-sort.spec.ts—then manually reviewed and refined locators and assertions.

AI-Assisted Test Design: Generated edge cases, synthetic test data, and triaged broken test logs.

🚀 Getting Started

Prerequisites

Node.js (v20+ recommended)

npm

Installation

# Clone the repository
git clone https://github.com/YOUR-USERNAME/playwright-qa-practice.git
cd playwright-qa-practice

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

Running the Tests

# Run all tests (headless)
npx playwright test

# Run tests in headed mode (watch the browser)
npx playwright test --headed

# Run a specific test file
npx playwright test tests/saucedemo-pom.spec.ts --headed

# Open interactive UI mode
npx playwright test --ui

# View the HTML test report
npx playwright show-report

🗺️ Upcoming Enhancements

[ ] Promptfoo LLM evaluation config (hallucination & prompt regression checks)

[ ] Playwright Fixtures & storageState authentication reuse

[ ] GitHub Actions CI/CD workflow with automated report/trace artifacts
