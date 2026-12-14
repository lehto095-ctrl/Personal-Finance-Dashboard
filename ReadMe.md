# Personal Finance Dashboard

## Author

Adam Lehto

---

## Project Overview

The Personal Finance Dashboard is a responsive web application designed to help individuals track and manage their personal finances. Users can record income, expenses, and savings transactions while viewing real-time financial summaries and analytics.

The application provides an easy-to-use interface for monitoring financial activity, setting savings goals, visualizing spending patterns, and exporting financial records.

---

## Features

### Transaction Management
- Add income transactions
- Add expense transactions
- Add savings transactions
- Delete transactions
- View transaction history

### Financial Dashboard
- Total Income Calculation
- Total Expenses Calculation
- Total Savings Calculation
- Available Balance Calculation

### Savings Goal Tracker
- Set a savings goal
- View goal progress
- Interactive progress bar

### Search and Filter
- Search transactions by description
- Filter transactions by type:
  - Income
  - Expense
  - Savings

### Financial Analytics
- Total Transactions
- Highest Income
- Highest Expense
- Average Expense
- Savings Rate
- Monthly Summary Statistics

### Data Visualization
- Doughnut chart using Chart.js
- Visual breakdown of:
  - Income
  - Expenses
  - Savings

### User Experience
- Responsive design
- Mobile-friendly layout
- Dark Mode toggle
- Local Storage support
- CSV Export functionality

---

## Technologies Used

### HTML5
Used to build the structure of the website, including:

- Forms
- Tables
- Dashboard Cards
- Statistics Sections
- Savings Goal Components

### CSS3
Used to style the application, including:

- Responsive Layout
- Dark Mode
- Dashboard Design
- Progress Bar
- Cards and Tables
- Mobile Optimization

### JavaScript
Used to create website functionality, including:

- Transaction management
- Financial calculations
- Search and filtering
- Savings goal tracking
- Chart generation
- Local Storage
- CSV export

### Chart.js
Used to generate interactive financial charts.

---

## Project Structure

```text
personal-finance-dashboard/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets/
    └── screenshots/
```

---

## Installation Instructions

1. Download all project files.
2. Ensure the following files are in the same folder:

- index.html
- style.css
- script.js

3. Open index.html in a web browser.

No additional installation is required.

---

## How to Use

### Add a Transaction

1. Enter a description.
2. Enter an amount.
3. Select a date.
4. Choose a transaction type.
5. Click **Add Transaction**.

### Set a Savings Goal

1. Enter a goal amount.
2. Click **Save Goal**.
3. Track progress using the goal progress bar.

### Search Transactions

Use the search box to quickly locate transactions by description.

### Filter Transactions

Use the filter menu to display:

- All Transactions
- Income
- Expenses
- Savings

### Export Data

Click **Export CSV** to download transaction data as a spreadsheet-compatible file.

---

## Challenges and Solutions

### Challenge

Maintaining financial data after page refreshes.

### Solution

Implemented Local Storage to permanently store user transactions in the browser.

### Challenge

Providing clear visual analytics.

### Solution

Integrated Chart.js to generate a dynamic financial breakdown chart.

### Challenge

Creating a responsive user interface.

### Solution

Used CSS Grid, Flexbox, and responsive media queries to support desktop, tablet, and mobile devices.

---

## Lessons Learned

Through this project I improved my understanding of:

- HTML structure
- CSS responsive design
- DOM manipulation
- Event handling
- Local Storage
- Data visualization with Chart.js
- JavaScript arrays and objects
- Front-end project organization

---

## Future Improvements

Potential future enhancements include:

- Multiple user accounts
- Cloud database integration
- Budget category management
- Monthly reports
- Recurring transactions
- Financial forecasting
- Spending alerts and notifications

---

## Screenshots

Add screenshots of your completed application here.

Examples:

- Dashboard View
- Dark Mode
- Mobile View
- Savings Goal Tracker
- Financial Analytics Chart

---

## Live Demo

GitHub Pages Link:

```text
Add your GitHub Pages URL here
```

---

## Repository Link

GitHub Repository:

```text
Add your GitHub Repository URL here
```

---

## License

Educational Use Only

Created by Adam Lehto