let balance = localStorage.getItem("balance");

if (balance === null) {
    localStorage.setItem("balance", "1000");
}

let balanceBtn = document.getElementById("balanceBtn");
let depositBtn = document.getElementById("depositBtn");
let withdrawBtn = document.getElementById("withdrawBtn");

balanceBtn.addEventListener("click", () => {
    let balance = localStorage.getItem("balance");
    alert("Your Balance is: ₹" + balance);
});


depositBtn.addEventListener("click", () => {
    let amount = prompt("Enter amount to deposit:");

    if (amount === null || amount === "" || isNaN(amount)) {
        alert("Invalid amount");
        return;
    }

    let balance = Number(localStorage.getItem("balance"));
    balance += Number(amount);

    localStorage.setItem("balance", balance);

    alert("Deposit Successful! New Balance: ₹" + balance);
});


withdrawBtn.addEventListener("click", () => {
    let amount = prompt("Enter amount to withdraw:");

    if (amount === null || amount === "" || isNaN(amount)) {
        alert("Invalid amount");
        return;
    }

    let balance = Number(localStorage.getItem("balance"));

    if (amount > balance) {
        alert("Insufficient Balance");
        return;
    }

    balance -= Number(amount);
    localStorage.setItem("balance", balance);

    alert("Withdraw Successful! Remaining Balance: ₹" + balance);
});