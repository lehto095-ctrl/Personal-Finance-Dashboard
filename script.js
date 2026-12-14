// =====================
// DATA
// =====================

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

let savingsGoal =
    Number(localStorage.getItem("savingsGoal")) || 0;

let financeChart = null;

// =====================
// ELEMENTS
// =====================

const addBtn = document.getElementById("addBtn");
const goalBtn = document.getElementById("goalBtn");
const exportBtn = document.getElementById("exportBtn");
const searchBox = document.getElementById("searchBox");
const filterType = document.getElementById("filterType");
const themeToggle = document.getElementById("themeToggle");

// =====================
// EVENT LISTENERS
// =====================

addBtn.addEventListener("click", addTransaction);
goalBtn.addEventListener("click", saveGoal);
exportBtn.addEventListener("click", downloadCSV);

searchBox.addEventListener("keyup", renderTransactions);
filterType.addEventListener("change", renderTransactions);

// =====================
// ADD TRANSACTION
// =====================

function addTransaction() {

    const description =
        document.getElementById("description").value.trim();

    const amount =
        parseFloat(document.getElementById("amount").value);

    const date =
        document.getElementById("date").value;

    const type =
        document.getElementById("type").value;

    if (
        description === "" ||
        isNaN(amount) ||
        amount <= 0 ||
        date === ""
    ) {
        alert("Please complete all fields.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description,
        amount,
        date,
        type
    };

    transactions.push(transaction);

    saveTransactions();

    clearForm();

    renderTransactions();
}

function clearForm() {
    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
}

// =====================
// SAVE DATA
// =====================

function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// =====================
// DELETE TRANSACTION
// =====================

function deleteTransaction(id) {

    transactions =
        transactions.filter(
            transaction => transaction.id !== id
        );

    saveTransactions();

    renderTransactions();
}

// =====================
// RENDER TABLE
// =====================

function renderTransactions() {

    const tbody =
        document.getElementById("transactionList");

    if (!tbody) return;

    tbody.innerHTML = "";

    const search =
        searchBox.value.toLowerCase();

    const filter =
        filterType.value;

    const filteredTransactions =
        transactions.filter(transaction => {

            const searchMatch =
                transaction.description
                    .toLowerCase()
                    .includes(search);

            const filterMatch =
                filter === "all"
                    ? true
                    : transaction.type === filter;

            return searchMatch && filterMatch;
        });

    filteredTransactions.forEach(transaction => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.description}</td>
            <td>${transaction.type}</td>
            <td>$${transaction.amount.toFixed(2)}</td>
            <td>
                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(row);
    });

    updateDashboard();
}

// =====================
// DASHBOARD
// =====================

function updateDashboard() {

    const income =
        transactions
            .filter(t => t.type === "income")
            .reduce((sum, t) => sum + t.amount, 0);

    const expenses =
        transactions
            .filter(t => t.type === "expense")
            .reduce((sum, t) => sum + t.amount, 0);

    const savings =
        transactions
            .filter(t => t.type === "savings")
            .reduce((sum, t) => sum + t.amount, 0);

    const balance =
        income - expenses - savings;

    document.getElementById("incomeTotal")
        .textContent =
        `$${income.toFixed(2)}`;

    document.getElementById("expenseTotal")
        .textContent =
        `$${expenses.toFixed(2)}`;

    document.getElementById("savingsTotal")
        .textContent =
        `$${savings.toFixed(2)}`;

    document.getElementById("balanceTotal")
        .textContent =
        `$${balance.toFixed(2)}`;

    updateStatistics(
        income,
        expenses,
        savings
    );

    updateSavingsGoal(
        savings
    );

    updateChart(
        income,
        expenses,
        savings
    );
}

// =====================
// STATISTICS
// =====================

function updateStatistics(
    income,
    expenses,
    savings
) {

    const expensesList =
        transactions.filter(
            t => t.type === "expense"
        );

    const incomeList =
        transactions.filter(
            t => t.type === "income"
        );

    const highestExpense =
        expensesList.length
            ? Math.max(...expensesList.map(t => t.amount))
            : 0;

    const highestIncome =
        incomeList.length
            ? Math.max(...incomeList.map(t => t.amount))
            : 0;

    const averageExpense =
        expensesList.length
            ? expenses / expensesList.length
            : 0;

    const savingsRate =
        income > 0
            ? ((savings / income) * 100).toFixed(1)
            : 0;

    document.getElementById("transactionCount").textContent =
        transactions.length;

    document.getElementById("highestExpense").textContent =
        `$${highestExpense.toFixed(2)}`;

    document.getElementById("highestIncome").textContent =
        `$${highestIncome.toFixed(2)}`;

    document.getElementById("averageExpense").textContent =
        `$${averageExpense.toFixed(2)}`;

    document.getElementById("savingsRate").textContent =
        `${savingsRate}%`;

    document.getElementById("monthlyIncome").textContent =
        `$${income.toFixed(2)}`;

    document.getElementById("monthlyExpenses").textContent =
        `$${expenses.toFixed(2)}`;

    document.getElementById("monthlySavings").textContent =
        `$${savings.toFixed(2)}`;

    document.getElementById("largestExpense").textContent =
        `$${highestExpense.toFixed(2)}`;
}

// =====================
// GOAL TRACKER
// =====================

function saveGoal() {

    savingsGoal =
        Number(
            document.getElementById("goalAmount").value
        );

    localStorage.setItem(
        "savingsGoal",
        savingsGoal
    );

    renderTransactions();
}

function updateSavingsGoal(savings) {

    if (savingsGoal <= 0) {

        document.getElementById("progressBar").style.width = "0%";
        return;
    }

    const percent =
        Math.min(
            (savings / savingsGoal) * 100,
            100
        );

    document.getElementById("progressBar").style.width =
        percent + "%";

    document.getElementById("goalText").textContent =
        `Goal Progress: ${percent.toFixed(1)}%`;
}

// =====================
// EXPORT CSV
// =====================

function downloadCSV() {

    let csv =
        "Date,Description,Type,Amount\n";

    transactions.forEach(transaction => {

        csv +=
            `${transaction.date},${transaction.description},${transaction.type},${transaction.amount}\n`;

    });

    const blob =
        new Blob([csv], {
            type: "text/csv"
        });

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;
    link.download = "transactions.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
}

// =====================
// DARK MODE
// =====================

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark")
    );
});

if (
    localStorage.getItem("darkMode") === "true"
) {
    document.body.classList.add("dark");
}

// =====================
// CHART
// =====================

function updateChart(
    income,
    expenses,
    savings
) {

    const canvas =
        document.getElementById("financeChart");

    if (!canvas) return;

    const ctx =
        canvas.getContext("2d");

    if (financeChart) {
        financeChart.destroy();
    }

    financeChart =
        new Chart(ctx, {

            type: "doughnut",

            data: {
                labels: [
                    "Income",
                    "Expenses",
                    "Savings"
                ],

                datasets: [{
                    data: [
                        income,
                        expenses,
                        savings
                    ],

                    backgroundColor: [
                        "#2ecc71",
                        "#e74c3c",
                        "#3498db"
                    ]
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
}

// =====================
// INITIAL LOAD
// =====================

renderTransactions();
