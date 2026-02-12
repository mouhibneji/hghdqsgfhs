const books = [
    {
        id: 1,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Fiction",
        year: 1960,
        price: 20.00,
        description: "A novel about the serious issues of rape and racial inequality.",
        cover: "https://m.media-amazon.com/images/I/81O7u0dGaWL._SY342_.jpg"
    },
    {
        id: 2,
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        category: "Finance",
        year: 1997,
        description: "A guide to financial literacy, wealth building, and money mindset.",
        cover: "https://img1.od-cdn.com/ImageType-400/6852-1/%7B8FA0C378-E097-4A73-AA3E-3C7897B3396C%7DIMG400.JPG"
    },
    {
        id: 3,
        title: "The 48 Laws of Power",
        author: "Robert Greene",
        category: "Psychology", 
        year: 1998,
        description: "A guide to power, strategy, and social dynamics through 48 laws.",
        cover: "https://images.epagine.fr/781/9781861972781_1_75.jpg"
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Romance",
        year: 1813,
        description: "A romantic novel of manners that depicts the emotional development of protagonist Elizabeth Bennet.",
        cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1487841905i/84979.jpg"
    },
    {
        id: 5,
        title: "Sherlock Holmes",
        author: "Arthur Conan Doyle",
        category: "Mystery",
        year: 1887,
        description: "Classic detective stories featuring Sherlock Holmes and Dr. Watson.",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5KcMO6EJKZja_eSPukYrCXTqNJR8qXV4RRw&s"
    },
    {
        id: 6,
        title: "The Da Vinci Code",
        author: "Dan Brown",
        category: "Mystery",
        year: 2003,
        description: "A mystery thriller novel that follows symbologist Robert Langdon.",
        cover: "https://thefirstedition-prod.s3.us-east-2.amazonaws.com/wp-content/uploads/2021/04/16031627/Brown-Dan_The-Da-Vinci-Code_10881-3-e1669652624978.jpg"
    },
    {
        id: 7,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        year: 1988,
        description: "A popular-science book on cosmology by British physicist Stephen Hawking.",
        cover: "https://thefirstedition-prod.s3.us-east-2.amazonaws.com/wp-content/uploads/2024/12/04194051/Hawking-Stephen_A-Brief-History-of-Time_16601-2.jpg"
    },
    {
        id: 8,
         title: "Les Misérables",
        author: "Victor Hugo",
        category: "Classic",
        year: 1862,
        description: "French historical novel about justice, love, and redemption.",
        cover: "https://c8.alamy.com/compfr/c912ar/les-miserables-de-victor-hugo-c912ar.jpg"
    },
    {
        id: 9,
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        category: "Fantasy",
        year: 1997,
        description: "The first novel in the Harry Potter series.",
        cover: "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?w=300&h=400&fit=crop"
    },
    {
        id: 10,
        title: "The Trial",
        author: "Franz Kafka",
        category: "Philosophy",
        year: 1925,
        description: "Surreal story of a man arrested for unknown reasons.",
        cover: "https://webdiag547.blob.core.windows.net/live/images%2Fbooks%2F69786.jpg?sv=2020-04-08&st=2025-11-20T15%3A23%3A27Z&se=2030-11-20T15%3A28%3A27Z&sr=c&sp=r&sig=LEsvvkFM1m1FJJ9cnRHww4NmmhnolBAVT%2BSDKUwMgpw%3D"
    },
    {
        id: 11,
        title: "Crime and Punishment",
        author: "Fyodor Dostoevsky",
        category: "Classic",
        year: 1866,
        description: "Psychological novel about morality and guilt.",
        cover: "https://i.ebayimg.com/images/g/8lgAAOSwQSFmCIpU/s-l1200.jpg"
    }
];

let order = [];
let currentCategory = 'all';
let currentSearch = '';

const booksList = document.getElementById('booksList');
const orderList = document.getElementById('orderList');
const navMenu = document.querySelector('.nav-menu');
const searchInput = document.getElementById('searchInput');
const bookCount = document.getElementById('bookCount');
const totalBooks = document.getElementById('totalBooks');
const checkoutBtn = document.getElementById('checkoutBtn');
const bookDetailsModal = document.getElementById('bookDetailsModal');
const modalBookContent = document.getElementById('modalBookContent');
const closeModal = document.querySelector('.close-modal');

function init() {
    loadCategories();
    displayBooks();
    updateOrderDisplay();
    
    searchInput.addEventListener('input', handleSearch);
    checkoutBtn.addEventListener('click', handleCheckout);
    closeModal.addEventListener('click', () => {
        bookDetailsModal.style.display = 'none';
    });
    
    window.addEventListener('click', (event) => {
        if (event.target === bookDetailsModal) {
            bookDetailsModal.style.display = 'none';
        }
    });
}

function loadCategories() {
    const categories = ['all', ...new Set(books.map(book => book.category))];
    
    const existingItems = navMenu.querySelectorAll('li:not(:first-child)');
    existingItems.forEach(item => item.remove());
    
    categories.forEach(category => {
        if (category !== 'all') {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#';
            a.textContent = category;
            a.dataset.category = category;
            a.addEventListener('click', (e) => {
                e.preventDefault();
                setActiveCategory(category);
            });
            li.appendChild(a);
            navMenu.appendChild(li);
        }
    });
}

function setActiveCategory(category) {
    currentCategory = category;
    
    const allLinks = document.querySelectorAll('.nav-menu a');
    allLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.category === category) {
            link.classList.add('active');
        }
    });
    
    displayBooks();
}

function handleSearch(e) {
    currentSearch = e.target.value.toLowerCase();
    displayBooks();
}

function getFilteredBooks() {
    return books.filter(book => {
        const matchesCategory = currentCategory === 'all' || book.category === currentCategory;
        const matchesSearch = currentSearch === '' || 
            book.title.toLowerCase().includes(currentSearch) ||
            book.author.toLowerCase().includes(currentSearch);
        return matchesCategory && matchesSearch;
    });
}

function displayBooks() {
    const filteredBooks = getFilteredBooks();
    
    booksList.innerHTML = '';
    bookCount.textContent = filteredBooks.length;
    
    if (filteredBooks.length === 0) {
        booksList.innerHTML = '<p class="no-books">No books found. Try a different search or category.</p>';
        return;
    }
    
    filteredBooks.forEach(book => {
        const bookCard = createBookCard(book);
        booksList.appendChild(bookCard);
    });
}

function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    card.innerHTML = `
        <img src="${book.cover}" alt="${book.title}" class="book-cover">
        <div class="book-info">
            <h3>${book.title}</h3>
            <p class="book-author">${book.author}</p>
            <div class="book-meta">
                <span class="category-badge">${book.category}</span>
                <span class="book-year">${book.year}</span>
            </div>
            <button class="add-to-order-btn" onclick="addToOrder(${book.id})">
                <i class="fas fa-plus"></i> Add to Order
            </button>
        </div>
    `;
    
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('add-to-order-btn')) {
            showBookDetails(book);
        }
    });
    
    return card;
}

function showBookDetails(book) {
    modalBookContent.innerHTML = `
        <div class="modal-book">
            <img src="${book.cover}" alt="${book.title}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">
            <h2>${book.title}</h2>
            <h3>by ${book.author}</h3>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Published:</strong> ${book.year}</p>
            <p style="margin-top: 20px; line-height: 1.8;">${book.description}</p>
            <button onclick="addToOrder(${book.id}); bookDetailsModal.style.display='none';" 
                    class="add-to-order-btn" style="margin-top: 20px; width: auto; padding: 10px 30px;">
                <i class="fas fa-cart-plus"></i> Add to Order
            </button>
        </div>
    `;
    
    bookDetailsModal.style.display = 'block';
}

function addToOrder(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    const existingOrderItem = order.find(item => item.id === bookId);
    
    if (existingOrderItem) {
        existingOrderItem.quantity += 1;
    } else {
        order.push({
            id: book.id,
            title: book.title,
            author: book.author,
            quantity: 1
        });
    }
    
    updateOrderDisplay();
}

function removeFromOrder(bookId) {
    const index = order.findIndex(item => item.id === bookId);
    if (index !== -1) {
        order.splice(index, 1);
        updateOrderDisplay();
    }
}

function updateOrderDisplay() {
    orderList.innerHTML = '';
    
    if (order.length === 0) {
        orderList.innerHTML = '<p class="empty-order">Your order is empty</p>';
        totalBooks.textContent = '0';
        checkoutBtn.disabled = true;
        return;
    }
    
    let totalItems = 0;
    
    order.forEach(item => {
        totalItems += item.quantity;
        
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div>
                <h4>${item.title}</h4>
                <p style="font-size: 0.9rem; color: #7f8c8d;">${item.author}</p>
                <p style="font-size: 0.9rem;">Quantity: ${item.quantity}</p>
            </div>
            <button class="remove-item-btn" onclick="removeFromOrder(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        orderList.appendChild(orderItem);
    });
    
    totalBooks.textContent = totalItems.toString();
    checkoutBtn.disabled = false;
}

function handleCheckout() {
    if (order.length === 0) return;
    
    const totalItems = order.reduce((sum, item) => sum + item.quantity, 0);
    const bookTitles = order.map(item => `${item.title} (${item.quantity}x)`).join('\n');
    
    const confirmation = confirm(
        `Checkout Confirmation\n\n` +
        `You are ordering ${totalItems} book(s):\n\n` +
        `${bookTitles}\n\n` +
        `Proceed with checkout?`
    );
    
    if (confirmation) {
        alert('Thank you for your order! Your books will be ready for pickup shortly.');
        order = [];
        updateOrderDisplay();
    }
}

document.addEventListener('DOMContentLoaded', init);