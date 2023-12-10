window.addEventListener("load", loadProduct);

function loadProduct() {
    let queryString = window.location.search;
    let urlParams = new URLSearchParams(queryString);

    let product_section = document.getElementById("product_information");

    for (let i = 0; i < productsList.length; i++) {
        if (productsList[i].productName === urlParams.get('product')) {
            let tag = document.createElement("section");

            tag.className = "product_information";

            let info = document.createElement("h3");
            let infoText = document.createTextNode(productsList[i].productName + " " + productsList[i].productCategory + " " + productsList[i].productPrice);
            info.appendChild(infoText);
            tag.appendChild(info);

            let divContainer = document.createElement("div");
            divContainer.className = "grid-container";

            let img = document.createElement("img");
            img.src = productsList[i].productImgLocation;
            img.alt = productsList[i].productImgAlt;
            img.className = "grid-item";
            divContainer.appendChild(img)

            let divTag = document.createElement("div");
            divTag.className = "grid-item"

            let spec = document.createElement("p");
            let specText = document.createTextNode(productsList[i].productDescription);
            spec.appendChild(specText);
            divTag.appendChild(spec)

            if (productsList[i].productLink) {
                let aLink = document.createElement("a");
                aLink.text = 'Details page for ' + productsList[i].productName + " " + productsList[i].productCategory;
                aLink.href = productsList[i].productLink;
                divTag.appendChild(aLink)
            }

            let detailsTag = document.createElement("section");
            let details = document.createElement("h4");
            let detailsText = document.createTextNode("Details");
            details.appendChild(detailsText);
            detailsTag.appendChild(details);

            let description = document.createElement("p");
            let descriptionText = document.createTextNode(productsList[i].productDescription);
            description.appendChild(descriptionText);
            detailsTag.appendChild(description);
            divTag.appendChild(detailsTag);
            divContainer.appendChild(divTag)
            tag.appendChild(divContainer);
            product_section.appendChild(tag);
        }
    }
}