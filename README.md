# Playwright Automation Framework — Automation Exercise

A TypeScript-based end-to-end test automation framework built with Playwright,
following the Page Object Model (POM) design pattern.

---

## 🛠️ Tech Stack

| Tool            | Version      | Purpose                        |
|-----------------|--------------|--------------------------------|
| Playwright      | Latest       | Browser automation framework   |
| TypeScript      | Latest       | Type-safe scripting language   |
| Node.js         | >= 18.x      | JavaScript runtime             |
| JSON            | —            | Test data management           |

---

## 📁 Project Structure
project/
├── test-utilities/                        # Page Object Model files
│   ├── SignUpPage.ts              # Signup page helper functions
│   └── LoginPage.ts              # Login page helper functions (upcoming)
│
├── tests/                        # Test spec files
│   └── signUp.spec.ts            # Signup test cases
│
├── test-data/                    # Test data (JSON)
│   └── userData.json             # User details for tests
│
├── playwright.config.ts          # Playwright configuration
├── package.json                  # Project dependencies
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # Project documentation

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) >= 18.x
- [npm](https://www.npmjs.com/) >= 9.x
- [Git](https://git-scm.com/)

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install
```

### 4. Run Tests
```bash
# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/signUp.spec.ts

# Run tests in headed mode (see the browser)
npx playwright test --headed

# Run tests in a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### 5. View Test Report
```bash
npx playwright show-report
```

---

## 🔧 Configuration

The `playwright.config.ts` file controls global settings:
```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://automationexercise.com',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
```

| Config              | Value                              | Description                          |
|---------------------|------------------------------------|--------------------------------------|
| `testDir`           | `./tests`                          | Folder where test files are located  |
| `baseURL`           | `https://automationexercise.com`   | Base URL for all page navigations    |
| `headless`          | `false`                            | Run browser in visible mode          |
| `screenshot`        | `only-on-failure`                  | Capture screenshot on test failure   |
| `video`             | `retain-on-failure`                | Record video on test failure         |

---

## 📦 Test Data

Test data is stored in `test-data/userData.json`:
```json
{
  "details": {
    "username": "John Doe",
    "email": "johndoe_test123@gmail.com",
    "password": "Test@1234",
    "day": "10",
    "month": "6",
    "year": "1995",
    "firstName": "John",
    "lastName": "Doe",
    "company": "Test Corp",
    "address1": "123 Main Street",
    "address2": "Apt 4B",
    "country": "United States",
    "state": "New York",
    "city": "New York",
    "zipcode": "10001",
    "mobileNumber": "9876543210"
  }
}
```

> ⚠️ **Note:** Do not commit real personal data. Use dummy/test values only.

---

## 🧩 Page Object Structure

Each page of the application has its own dedicated class file inside `pages/`.

### Example — `SignUpPage.ts`

| Function                  | Description                              |
|---------------------------|------------------------------------------|
| `navigate()`              | Navigates to the signup/login page       |
| `enterSignupDetails()`    | Fills name and email, clicks Signup      |
| `selectGender()`          | Selects gender radio button              |
| `enterPassword()`         | Fills password field                     |
| `selectDateOfBirth()`     | Selects day, month, year dropdowns       |
| `checkNewsletterAndOffers()` | Checks newsletter and offers checkboxes |
| `fillAddressDetails()`    | Fills all address and personal fields    |
| `clickCreateAccount()`    | Submits the account creation form        |
| `verifyAccountCreated()`  | Asserts account created page is shown    |

---

## 🧪 Test Cases

### `signUp.spec.ts`

| Test Case                            | Description                                      | Status |
|--------------------------------------|--------------------------------------------------|--------|
| Should successfully create a new account | Full end-to-end signup flow with all fields  | ✅ Active |

---

## 📊 Reports

Playwright generates an HTML report after each test run. To open it:
```bash
npx playwright show-report
```

Reports include:
- ✅ Pass / ❌ Fail status per test
- 📸 Screenshots on failure
- 🎥 Video recordings on failure
- 🪵 Detailed logs and error traces

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
```bash
   git checkout -b feature/your-feature-name
```
3. Commit your changes
```bash
   git commit -m "feat: add your feature description"
```
4. Push to your branch
```bash
   git push origin feature/your-feature-name
```
5. Open a Pull Request

---

## 📌 Best Practices Followed

- ✅ Page Object Model (POM) design pattern
- ✅ One page class per file
- ✅ Test data separated from test logic (JSON)
- ✅ `data-qa` attributes used for stable locators
- ✅ No hardcoded values in test files
- ✅ Meaningful function names per action
- ✅ Assertions inside Page Object for reusability

---

## 📄 License

This project is for learning and practice purposes using
[automationexercise.com](https://automationexercise.com).

---

## 👤 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [your-linkedin](https://linkedin.com/in/your-linkedin)