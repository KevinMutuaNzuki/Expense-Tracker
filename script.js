let expenses = [];

const nameInput = document.getElementById("expenseName");
const amountInput = document.getElementById("expenseAmount");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("expenseTable");
const totalDisplay = document.getElementById("total");

addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if(!name || isNaN(amount)) {
        alert("Please enter valid expense details");
        return;
    }
    const expense ={
        name,
        amount
    }
     expenses.push(expense);

    nameInput.value = "";
    amountInput.value = "";

    renderExpenses();
});

function renderExpenses() {
    tableBody.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.name}</td>
            <td>${expense.amount.toFixed(2)}</td>
            <td>
                <button onclick="deleteExpense(${index})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    totalDisplay.textContent = total.toFixed(2);
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
}