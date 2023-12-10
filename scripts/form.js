window.addEventListener("load", getProducts);

function getProducts() {
    let products_section = document.getElementById("product");
    console.log(categories.length);
    for (let j = 0; j < categories.length; j++) {

        let catTag = document.createElement("optgroup");
        catTag.label = categories[j];
        console.log(productsList.length);
        for (let i = 0; i < productsList.length; i++) {
            if (categories[j] === productsList[i].productCategory) {

                let option = document.createElement("option");

                let name = document.createTextNode(productsList[i].productName);
                option.appendChild(name);

                let space = document.createTextNode(" ")
                option.appendChild(space);

                let price = document.createTextNode(productsList[i].productPrice)
                option.appendChild(price);

                option.value = productsList[i].productName;

                catTag.appendChild(option);
            }
        }
        products_section.appendChild(catTag);
    }
}