# Home Takeaway Task – Quality Assurance Trainee

End-to-end signup automation built with **Playwright** and **Node.js**. The test automates the complete signup flow and handles the email OTP dynamically using **Mailosaur**, so the verification code does not need to be entered manually.

## Tech Stack

- **Node.js** – JavaScript runtime
- **Playwright** – End-to-end browser automation
- **Mailosaur** – Email inbox access and dynamic OTP retrieval
- **dotenv** – Environment-variable configuration

## Project Structure

```text
QA-WEB-AUTOMATION/
├── node_modules/          # Installed npm packages
├── playwright-report/     # Generated HTML test report
├── test-data/             # Test data and files used by the tests
├── test-results/           # Test output, traces, and other artifacts
├── tests/                  # Playwright test specifications
├── utils/                  # Reusable helper functions
├── .env                    # Local environment variables (not committed)
├── .env.example            # Example environment-variable template
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.js    # Playwright configuration
└── README.md
```

## Prerequisites

Before running the project, make sure you have:

- [Node.js](https://nodejs.org/) installed (an active LTS version is recommended).
- npm installed (it is included with Node.js).
- A [Mailosaur](https://mailosaur.com/) account with an API key and a server ID.

## Setup and Installation

### 1. Clone or download the project

Open a terminal in the project root directory (`QA-WEB-AUTOMATION`).

### 2. Install dependencies


npm install


### 3. Install the Playwright Chromium browser

If Chromium is not already installed for Playwright, run:


npx playwright install chromium


### 4. Configure environment variables

Create a local `.env` file in the project root using `.env.example` as the template.


Open `.env` and fill in the required values using your Mailosaur account:

1. Sign in to your [Mailosaur account](https://mailosaur.com/).
2. Copy your **API key** from your Mailosaur account.
3. Copy your **Server ID** from your Mailosaur server details.
4. Add both values to the corresponding variables already defined in `.env.example`.

Keep the variable names from `.env.example` unchanged. Replace only the placeholder values with your own credentials.



## Run the Signup Automation

To run the end-to-end signup test in a visible Chromium browser:


npx playwright test --headed --project=chromium




## View the Test Report

After the test execution, open the generated Playwright HTML report:

npx playwright show-report



