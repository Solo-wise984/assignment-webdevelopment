// 1. Dynamic Greeting & Date
const greetingTag = document.getElementById('greeting');
const dateTag = document.getElementById('current-date');
const hour = new Date().getHours();

if (hour < 12) greetingTag.innerText = "Good Morning!";
else if (hour < 18) greetingTag.innerText = "Good Afternoon!";
else greetingTag.innerText = "Good Evening!";

dateTag.innerText = "Today is " + new Date().toLocaleDateString();

// 2. Shopping Cart Logic
let count = 0;
const cartDisplay = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartDisplay.innerText = count;
    });
});

// 3. Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

// 4. Form Validation (Add this to your contact.html script)
function validateForm() {
    const email = document.getElementById('email').value;
    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return false;
    }
    return true;
}
