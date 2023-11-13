// Sorting buttons and logic
const toggleSortOptionsButton = document.getElementById('toggleSortOptions');
const sortOption = document.getElementById('sortOption');
const sortDirection = document.getElementById('sortDirection');
const sortButton = document.getElementById('sortButton');
const categorySelect = document.getElementById('category');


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
    // Hide the sorting options after sorting
    sortOption.classList.add('hidden');
    sortDirection.classList.add('hidden');
    sortButton.classList.add('hidden');
    categorySelect.classList.add('hidden');
}