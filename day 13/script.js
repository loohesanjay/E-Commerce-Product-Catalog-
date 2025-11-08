const productsContainer = document.getElementById('products-container');
const priceFilterInput = document.getElementById('price-filter');
const sortSelector = document.getElementById('sort-selector');
let products = []; // Store the original fetched data
let filteredAndSortedProducts = []; // Store the currently displayed data

// --- 1. Fetch and Display Product Data ---
async function fetchProducts() {
    try {
        // Using simulated data for a standalone script:
        products = [
            { id: 1, name: "Laptop Pro", price: 12000, category: "Electronics" },
            { id: 2, name: "Coffee Mug", price: 1500, category: "Home Goods" },
            { id: 3, name: "Mouse Pad", price: 500, category: "Accessories" },
            { id: 4, name: "Gaming PC", price: 180000, category: "Electronics" },
            { id: 5, name: "Book Collection", price: 4500, category: "Books" },
            { id: 6, "name": "Headphones", "price": 4900, "category": "Electronics" }
        ];

        // Adjust the price filter max based on the loaded data (1800 in this case)
        if (priceFilterInput) {
             const maxPriceInData = Math.max(...products.map(p => p.price));
             priceFilterInput.max = maxPriceInData;
             priceFilterInput.value = maxPriceInData; // Set slider to max initially
             document.getElementById('price-value').textContent = `₹${maxPriceInData}`;
        }
        
        filteredAndSortedProducts = [...products]; // Start with all products
        renderProducts(filteredAndSortedProducts);
    } catch (error) {
        console.error('Error fetching products:', error);
        productsContainer.innerHTML = 'Failed to load products.';
    }
}

function renderProducts(productList) {
    productsContainer.innerHTML = ''; // Clear existing content
    productList.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-card';
        // 4. Display product details when a user clicks on a product (attaching event listener)
        productDiv.setAttribute('data-product-id', product.id);
        productDiv.addEventListener('click', () => showProductDetails(product.id));

        productDiv.innerHTML = `
            <h3>${product.name}</h3>
            <p><strong>Category:</strong> ${product.category}</p>
            <p><strong>Price:</strong> ₹${product.price.toFixed(2)}</p>
        `;
        productsContainer.appendChild(productDiv);
    });
}

// --- 2. Implement Price Filtering and 3. Add Sorting Functionality ---
function applyFiltersAndSort() {
    let currentProducts = [...products]; // Start with original data

    // 2. Filtering Logic (e.g., show products below $500)
    const maxPrice = parseFloat(priceFilterInput.value) || Infinity;
    currentProducts = currentProducts.filter(product => product.price <= maxPrice);

    // Update the label next to the slider/input
    document.getElementById('price-value').textContent = `₹${maxPrice}`;

    // 3. Sorting Logic
    const sortValue = sortSelector.value;

    currentProducts.sort((a, b) => {
        if (sortValue === 'price-asc') {
            return a.price - b.price;
        } else if (sortValue === 'price-desc') {
            return b.price - a.price;
        } else if (sortValue === 'name-asc') {
            return a.name.localeCompare(b.name);
        }
        // Default (or 'none') - keep original order or by ID
        return a.id - b.id;
    });

    filteredAndSortedProducts = currentProducts;
    renderProducts(filteredAndSortedProducts);
}

// --- 4. Display Product Details ---
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`
            --- Product Details ---
            Name: ${product.name}
            Category: ${product.category}
            Price: ₹${product.price.toFixed(2)}
            ID: ${product.id}
            (In a real app, this would open a modal or a new page)
        `);
    }
}

// --- Event Listeners and Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Initial data load
    fetchProducts();
    
    // Attach event listeners to filter/sort controls
    // Note: Event listeners are attached after the fetchProducts call
    // because priceFilterInput.max is set inside fetchProducts.
    if (priceFilterInput) {
        priceFilterInput.addEventListener('input', applyFiltersAndSort);
    }
    if (sortSelector) {
        sortSelector.addEventListener('change', applyFiltersAndSort);
    }
});