let currentTotal = 0;

// Item eka bill ekata add kireema
function addToOrder(itemName, price) {
    const orderList = document.getElementById('order-list');
    
    // Aluth list item ekak hadamu
    const li = document.createElement('li');
    li.className = 'order-item';
    li.innerHTML = `<span>${itemName}</span> <span>Rs. ${price}</span>`;
    
    // Bill list ekata add kirima
    orderList.appendChild(li);

    // Total eka update kirima
    currentTotal += price;
    document.getElementById('total-amount').innerText = currentTotal.toLocaleString();
}

// Order eka confirm kirima
function confirmOrder() {
    if (currentTotal === 0) {
        alert("Karunakarala aduma tharame ek food item ekak wath choose karanna.");
    } else {
        alert("Obage order eka sthira karana ladi!\nFull Total: Rs. " + currentTotal.toLocaleString());
        
        // Reset kireema (Order eka iwara nisa)
        document.getElementById('order-list').innerHTML = "";
        currentTotal = 0;
        document.getElementById('total-amount').innerText = "0";
    }
}