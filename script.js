// =========================
// Variables
// =========================

let salary = 0;

let expenses = [];

// =========================
// Add Expense
// =========================

const expenseForm = document.getElementById("expenseForm");

expenseForm.addEventListener("submit", function(e){

    e.preventDefault();

    const expenseName = document.getElementById("expenseName").value.trim();

    const expenseAmount = Number(document.getElementById("expenseAmount").value);

    const error = document.getElementById("error");

    if(expenseName === "" || expenseAmount <= 0){

        error.innerText = "Please enter valid expense details.";

        return;
    }

    expenses.push({
        name: expenseName,
        amount: expenseAmount
    });

    error.innerText = "";

    updateUI();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

});

// =========================
// Update Salary
// =========================

const updateBtn = document.getElementById("updateSalaryBtn");

updateBtn.addEventListener("click", function () {

    const salaryInput = Number(document.getElementById("salary").value);

    const error = document.getElementById("error");

    if (salaryInput <= 0) {

        error.innerText = "Please enter a valid salary.";

        return;
    }

    salary = salaryInput;

    document.getElementById("salaryDisplay").innerText = salary;

    error.innerText = "";

    document.getElementById("salary").value = "";

});
// =========================
// Update UI
// =========================

function updateUI(){

    let totalExpense = 0;

    expenses.forEach(function(item){

        totalExpense += item.amount;

    });

    let balance = salary - totalExpense;

    document.getElementById("salaryDisplay").innerText = salary;

    document.getElementById("expenseDisplay").innerText = totalExpense;

    document.getElementById("balanceDisplay").innerText = balance;
    const balanceDisplay = document.getElementById("balanceDisplay");

if (balance >= 0) {
    balanceDisplay.style.color = "#22c55e";
} else {
    balanceDisplay.style.color = "#ef4444";
}

    renderExpenses();

    saveData();

}

// =========================
// Render Expense List
// =========================

function renderExpenses(){

    const expenseList = document.getElementById("expenseList");

    expenseList.innerHTML = "";

    const search = document
    .getElementById("searchExpense")
    .value
    .toLowerCase();

expenses
.filter(expense =>
    expense.name.toLowerCase().includes(search)
)
.forEach(function(expense, index){
        const li = document.createElement("li");

const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
});

li.innerHTML = `
    <span>${expense.name}</span>

    <span>₹${expense.amount}</span>

    <span>${today}</span>

    <button
        class="delete-btn"
        onclick="deleteExpense(${index})">
        <i class="fa-solid fa-trash"></i>
    </button>
`;

        expenseList.appendChild(li);

    });

}

function deleteExpense(index){

    if(confirm("Are you sure you want to delete this expense?")){

        expenses.splice(index,1);

        updateUI();

    }

}

function saveData(){

    localStorage.setItem("salary", JSON.stringify(salary));

    localStorage.setItem("expenses", JSON.stringify(expenses));

}

function loadData(){

    const savedSalary = localStorage.getItem("salary");
    const savedExpenses = localStorage.getItem("expenses");

    if(savedSalary){
        salary = JSON.parse(savedSalary);
    }

    if(savedExpenses){
        expenses = JSON.parse(savedExpenses);
    }

    updateUI();

}

window.onload = function(){

    loadData();

};

document.getElementById("searchExpense").addEventListener("keyup", function () {

    renderExpenses();

});