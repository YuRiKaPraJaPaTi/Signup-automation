# Signup Automation with Playwright

Automate the signup process on the following site: [Authorized Partner registration website](https://authorized-partner.vercel.app/) using **Playwright**, **TypeScript**, and **Receiver Email SDK**. The tests are executed on **Chromium**.

The project automates the complete signup workflow, including account setup, email OTP verification, agency details, professional experience, verification and preferences, document uploads, and final submission.

## 🚀 Tech Stack

- **Automation Framework:** Playwright
- **Language:** TypeScript
- **Browser:** Chromium
- **Email Service:** Receiver Email SDK
- **Environment Management:** dotenv
- **Runtime:** Node.js
- **Package Manager:** npm

## 📋 Prerequisites

Following are installed before running the project:

- Node
- npm
- Visual Studio Code (recommended)
- Git
- Chromium browser (installed through Playwright)
- Email Service: [Receiver Email](https://www.receiver.email/) for API key

## My Requirements & Dependencies versions

| Package               | Version  | Purpose                           |
| --------------------- | -------- | --------------------------------- |
| Node.js               | v22.18.0 | JavaScript runtime                |
| npm                   | 10.9.3   | Package manager                   |
| @playwright/test      | 1.66.1   | Browser automation                |
| @receiverdotemail/sdk | 3.0.0    | Temporary email and OTP retrieval |
| dotenv                | 18.0.10  | Environment variables             |

<!-- ## Installation

```
npm install
npm init playwright@latest
``` -->

## 📁 Project Structure

```text
Signup-automation/
├── tests/
│   ├── signup_automation.spec.ts
│   └── receiver_email.ts
├── test-data/
│   └── SampleFile.pdf
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```
git clone https://github.com/YuRiKaPraJaPaTi/Signup-automation.git
```

```
cd Signup-automation
```

### 2. Install dependencies

```
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add:

```
RECEIVER_API_KEY = your_receiver_api_key
```

Sign up at [Receiver Email](https://www.receiver.email/) to obtain an API key. Add the key to your `.env` file.

## ▶️ How to Run the Script

### Run a specific test file

Run the signup automation in headless mode:

```
npx playwright test tests/signup_automation.spec.ts
```

### Run tests with a visible browser

```
npx playwright test tests/signup_automation.spec.ts --headed
```

### View HTML test report

```
npx playwright show-report
```

## Documentation & Resources

- [Authorized Partner Registration Website](https://authorized-partner.vercel.app/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Receiver Email](https://www.receiver.email/)
- [Node.js Download](https://nodejs.org/en/download)
- [npm Documentation](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
