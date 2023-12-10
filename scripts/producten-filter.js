const searchInput = document.getElementById('search').value.toLowerCase();
const productsContainer = document.querySelector('.products');
const productsContainer2 = document.querySelector('.products2');
const productsContainer3 = document.querySelector('.products3');

const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');

// Parse the price values
const minPrice = parseFloat(minPriceInput.value);
const maxPrice = parseFloat(maxPriceInput.value);
function handleSearch() {
    console.log("handleSearch");

    const searchInput = document.getElementById('search').value.toLowerCase();
    const productsContainer = document.querySelector('.products');
    const productsContainer2 = document.querySelector('.products2');
    const productsContainer3 = document.querySelector('.products3');
    const categorySelect = document.getElementById('category');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');

    productsContainer.innerHTML = ''; // Clear previous search results
    productsContainer.style.marginTop = '50px';
    productsContainer2.innerHTML = ''; // Clear previous search results
// Reset CSS styles for productsContainer2
    productsContainer2.style.margin = '0';
    productsContainer2.style.padding = '0';
    productsContainer3.innerHTML = ''; // Clear previous search results

    const minPrice = parseFloat(minPriceInput.value);
    const maxPrice = parseFloat(maxPriceInput.value);

    const selectedCategory = categorySelect.value; // Get the selected category

    console.log("min " + minPrice);
    console.log("max " + maxPrice);

    // Filter products based on search input and price range
    const filteredProducts = productsList.filter(product => {
        const productName = product.productName.toLowerCase();
        const productPrice = parseFloat(product.productPrice);
        const productCategory = product.productCategory;

        const nameMatches = productName.includes(searchInput);
        console.log(productPrice);
        const priceInRange = (productPrice >= minPrice && productPrice <= maxPrice);
        const categoryMatches = selectedCategory === '' || productCategory === selectedCategory;

        return nameMatches && priceInRange && categoryMatches;
    });


    // Generate HTML for filtered products
    filteredProducts.forEach(product => {
        console.log(product.productCategory);
        let productHTML;
        if (product.productCategory === "Pizza"){
            productHTML = `
            <section data-category="${product.dataCat}">
                <a href="${product.productLink}">
                    <img src="${product.productImgLocation}" alt="${product.productImgAlt}">
                    <h4>${product.productName}</h4>
                </a>
                <p class="prijs">€${product.productPrice}</p>
                <p class="description">${product.productDescription}</p>
                <div class="size">
                    <select>
                        <option>Regular (25cm)</option>
                        <option>Medium (30cm)</option>
                        <option>Large (35cm)</option>
                        <option>XXL (40cm)</option>
                    </select>
                </div>
                <div class="quantity">
                    <select>
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                        <option>4</option>
                        <option>5</option>
                        <option>6</option>
                        <option>7</option>
                        <option>8</option>
                        <option>9</option>
                    </select>
                </div>
                <button>Add</button>
            </section>
        `;
            productsContainer.insertAdjacentHTML('beforeend', productHTML);
        }else {
            productHTML = `
            <section data-category="${product.dataCat}">
                <a href="${product.productLink}">

                    <img src="${product.productImgLocation}" alt="${product.productImgAlt}">

                    <h4>${product.productName}</h4>
                </a>
                <p class="prijs">€${product.productPrice}</p>
                <p class="description">${product.productDescription}</p>
                <button>Add</button>
            </section>
        `;
            productsContainer3.insertAdjacentHTML('beforeend', productHTML);
        }

        //productsContainer.insertAdjacentHTML('beforeend', productHTML);
    });
}

// Attach event listener to the search button
const searchButton = document.getElementById('searchButton');
searchButton.addEventListener('click', handleSearch);



// Sorting buttons and logic
const toggleSortOptionsButton = document.getElementById('toggleSortOptions');
const sortOption = document.getElementById('sortOption');
const sortDirection = document.getElementById('sortDirection');
const sortButton = document.getElementById('sortButton');
const categorySelect = document.getElementById('category'); // Add this line


toggleSortOptionsButton.addEventListener('click', () => {
    console.log("Toggle button clicked");
    sortOption.classList.toggle('hidden');
    sortDirection.classList.toggle('hidden');
    sortButton.classList.toggle('hidden');
    categorySelect.classList.toggle('hidden');
});

sortButton.addEventListener('click', handleSort);

function handleSort() {
    console.log("handleSort");

    productsContainer.innerHTML = ''; // Clear previous search results
    productsContainer.style.marginTop = '50px';
    productsContainer2.innerHTML = ''; // Clear previous search results
// Reset CSS styles for productsContainer2
    productsContainer2.style.margin = '0';
    productsContainer2.style.padding = '0';
    productsContainer3.innerHTML = ''; // Clear previous search results

    const searchInput = document.getElementById('search').value.toLowerCase();
    const selectedCategory = categorySelect.value; // Get the selected category
    // Get the currently filtered products based on search input and price range
    const filteredProducts = productsList.filter(product => {
        const productName = product.productName.toLowerCase();
        const productPrice = parseFloat(product.productPrice);
        const productCategory = product.productCategory;

        const nameMatches = productName.includes(searchInput);
        const priceInRange = (productPrice >= minPrice && productPrice <= maxPrice);
        const categoryMatches = selectedCategory === '' || productCategory === selectedCategory;

        return nameMatches && priceInRange && categoryMatches;
    });

    const sortOptionValue = sortOption.value;
    const sortDirectionValue = sortDirection.value;

    let sortedProducts = [...filteredProducts];

    if (sortOptionValue === 'name') {
        console.log("optionValue = name");
        sortedProducts.sort((a, b) => {
            const nameA = a.productName.toLowerCase();
            const nameB = b.productName.toLowerCase();
            if (sortDirectionValue === 'asc') {
                return nameA.localeCompare(nameB);
            } else {
                return nameB.localeCompare(nameA);
            }
        });
    } else if (sortOptionValue === 'price') {
        console.log("optionValue = price");
        sortedProducts.sort((a, b) => {
            const priceA = a.productPrice;
            const priceB = b.productPrice;
            if (sortDirectionValue === 'asc') {
                return priceA - priceB;
            } else {
                return priceB - priceA;
            }
        });
    }



    // Repopulate product containers with sorted products
    sortedProducts.forEach(product => {
        let productHTML;
        if (product.productCategory === "Pizza") {
            productHTML = `
            <section data-category="${product.dataCat}">
                <a href="${product.productLink}">
                    <img src="${product.productImgLocation}" alt="${product.productImgAlt}">
                    <h4>${product.productName}</h4>
                </a>
                <p class="prijs">€${product.productPrice}</p>
                <p class="description">${product.productDescription}</p>
                <div class="size">
                    <select>
                        <option>Regular (25cm)</option>
                        <option>Medium (30cm)</option>
                        <option>Large (35cm)</option>
                        <option>XXL (40cm)</option>
                    </select>
                </div>
                <div class="quantity">
                    <select>
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                        <option>4</option>
                        <option>5</option>
                        <option>6</option>
                        <option>7</option>
                        <option>8</option>
                        <option>9</option>
                    </select>
                </div>
                <button>Add</button>
            </section>
        `;
            productsContainer.insertAdjacentHTML('beforeend', productHTML);
        } else {
            productHTML = `
            <section data-category="${product.dataCat}">
                <a href="${product.productLink}">

                    <img src="${product.productImgLocation}" alt="${product.productImgAlt}">

                    <h4>${product.productName}</h4>
                </a>
                <p class="prijs">€${product.productPrice}</p>
                <p class="description">${product.productDescription}</p>
                <button>Add</button>
            </section>
        `;
            productsContainer3.insertAdjacentHTML('beforeend', productHTML);
        }
    });
    // Hide the sorting options after sorting
    sortOption.classList.add('hidden');
    sortDirection.classList.add('hidden');
    sortButton.classList.add('hidden');
    categorySelect.classList.add('hidden');
}


