window.addEventListener("load", () => {

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let address = document.getElementById("address");
    let amount = document.getElementById("amount");
    let size = document.getElementById("size");
    let delivery = document.getElementById("delivery");
    let message = document.getElementById("message");
    let IBAN = document.getElementById("iban");

    let queryString = window.location.search;
    let urlParams = new URLSearchParams(queryString);

    name.textContent = urlParams.get('name');
    email.textContent = urlParams.get('email');
    address.textContent = urlParams.get('address');
    amount.textContent = urlParams.get('amount');
    size.textContent = urlParams.get('size');
    if (urlParams.get('delivery') === "on"){
        delivery.textContent = "Yes";
    }else {
        delivery.textContent = "No";
    }
    message.textContent = urlParams.get('message');
    IBAN.textContent = urlParams.get('iban');
});