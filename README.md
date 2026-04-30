# Expense Tracker & Analyzer

A clean, modern, and fully responsive client-side application for tracking and analyzing personal expenses. Built with vanilla web technologies, this project emphasizes a fluid user experience, beautiful UI, and robust local data persistence.

## 🌟 Features

* **Add Expenses Seamlessly**: Easily log expenses with Date, Category, and Amount. Features a custom-built, icon-rich category dropdown.
* **View & Manage Records**: Access all your transactions in a structured, sortable table. Includes quick-filter search functionality and the ability to delete entries.
* **Comprehensive Analysis Dashboard**:
  * **Monthly Summaries**: Navigate through months to view total expenses, transaction counts, highest spending category, and average daily expense.
  * **Category Breakdown**: Visual bars displaying spending share across different categories.
  * **Daily Breakdown**: Detailed day-by-day record list. Click on any daily row to interactively filter the category breakdown for that specific day.
* **Data Persistence**: Uses browser `localStorage` to securely save your data locally across sessions, simulating a local JSON file (`expenses_data.json`).
* **Theming**: Integrated Light & Dark mode, automatically syncing with your system preferences or manually toggleable via the header icon.
* **Responsive Design**: Carefully crafted for both mobile and desktop experiences.

## 🛠️ Tech Stack

This project is built using purely client-side technologies to ensure speed and simplicity:

* **HTML5**: Semantic structure.
* **CSS3**: Modern styling utilizing CSS Variables for easy theming, Flexbox/Grid for layout, and smooth transitions.
* **JavaScript (Vanilla)**: Core logic for DOM manipulation, data handling, and local storage integration. No heavy frameworks.
* **Phosphor Icons**: Beautiful, consistent iconography used throughout the UI.
* **Google Fonts**: Utilizes `Syne` for headers/UI and `JetBrains Mono` for numbers and tabular data.

## 🚀 Getting Started

Since this is a fully client-side application, no backend server or build process is required!

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/expense-tracker.git
   ```
2. **Navigate to the directory**:
   ```bash
   cd expense-tracker
   ```
3. **Open the App**:
   Simply open the `index.html` file in any modern web browser.
   *(Alternatively, you can use a local server extension like Live Server in VS Code for a better development experience).*

## 📁 Project Structure

```text
├── index.html       # The main application layout and structure
├── styles.css       # All styling rules, dark mode variables, and animations
├── script.js        # Core application logic, event listeners, and data management
└── README.md        # Project documentation
```

## 💡 Usage Guide

1. **Adding an Expense**: Go to the `Add Expense` tab, select the date, choose a category from the custom dropdown, enter the amount in INR (₹), and click "Add Record".
2. **Viewing Expenses**: Switch to the `View Expenses` tab to see all logs. Use the search bar for quick filtering. Click "Delete" to remove any accidental entries.
3. **Analyzing Data**: Navigate to the `Analysis` tab to see a breakdown of your current month's spending. Use the arrows to switch months. Click on a specific date in the "Daily Breakdown" to see what categories you spent money on during that exact day.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/expense-tracker/issues).

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
