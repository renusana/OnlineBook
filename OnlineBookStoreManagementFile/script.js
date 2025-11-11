// book data
let books = [
    { title: "Atomic Habits", author: "James Clear", price: 450, category: "Self-Help" },
    { title: "The Alchemist", author: "Paulo Coelho", price: 350, category: "Fiction" },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 500, category: "Finance" },
    { title: "Ikigai", author: "Héctor García", price: 380, category: "Philosophy" },
    { title: "The Psychology of Money", author: "Morgan Housel", price: 560, category: "Finance" },
    { title: "Clean Code", author: "Robert C. Martin", price: 750, category: "Technology" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const bookContainer = document.getElementById("bookContainer");
const addBookBtn = document.getElementById("addBookBtn");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const filterBtn = document.getElementById("filterBtn");
const cartItems = document.getElementById("cartItems");

// Display Books
function displayBooks(filteredBooks = books) {
    bookContainer.innerHTML = "";
    filteredBooks.forEach((book, index) => {
        const div = document.createElement("div");
        div.className = "book-item";
        div.innerHTML = `
      <span><strong>${book.title}</strong></span>
      <span>${book.author}</span>
      <span>₹${book.price}</span>
      <span>${book.category}</span>
      <button onclick="addToCart(${index})">Add to Cart</button>`;
        bookContainer.appendChild(div);
    });
}

// Display Categories in Dropdown
function populateCategories() {
    const uniqueCategories = [...new Set(books.map(book => book.category))];
    categoryFilter.innerHTML = `<option value="All">All Categories</option>`;
    uniqueCategories.forEach(cat => {
        categoryFilter.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
}

// Add Book
addBookBtn.addEventListener("click", () => {
    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const price = parseFloat(document.getElementById("price").value);
    const category = document.getElementById("category").value.trim();

    if (title && author && price && category) {
        books.push({ title, author, price, category });
        populateCategories();
        displayBooks();
        document.querySelectorAll(".add-book input").forEach(i => i.value = "");
    } else {
        alert("Please fill all book details!");
    }
});

// Filter Books
filterBtn.addEventListener("click", () => {
    const selectedCategory = categoryFilter.value;
    const min = parseFloat(minPrice.value) || 0;
    const max = parseFloat(maxPrice.value) || Infinity;

    const filtered = books.filter(book => {
        return (
            (selectedCategory === "All" || book.category === selectedCategory) &&
            book.price >= min &&
            book.price <= max
        );
    });

    displayBooks(filtered);
});

// Search Books
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = books.filter(
        book =>
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query)
    );
    displayBooks(filtered);
});

// Add to Cart
function addToCart(index) {
    const selectedBook = books[index];
    cart.push(selectedBook);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Display Cart
function displayCart() {
    cartItems.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.title} - ₹${item.price}`;
        cartItems.appendChild(li);
    });
}

displayBooks();
populateCategories();
displayCart();
