// -------------------------
// BOOK CONSTRUCTOR FUNCTION
// -------------------------
// Creates a Book object with title, color, stars (rating), and description
function Book(title, color, stars, description) {
  this.title = title;           // Book title
  this.color = color;           // Background color for book card
  this.stars = stars;           // Number of stars (rating)
  this.description = description; // Description for the book details
}

// -------------------------
// CREATE BOOK OBJECTS
// -------------------------
// Shelf 1 books
var shelf1 = [
  new Book("Harry Potter and the Sorcerer's Stone", "rgb(267, 35, 7)", 4,
    "The first adventure of Harry Potter as he discovers he is a wizard and attends Hogwarts."),
  new Book("Harry Potter and the Chamber of Secrets", "rgb(29, 152, 22)", 3,
    "Harry returns to Hogwarts, where a mysterious chamber hides a deadly secret."),
  new Book("Harry Potter and the Prisoner of Azkaban", "rgb(255, 192, 203)", 4,
    "Harry learns about Sirius Black, a fugitive with ties to his past."),
  new Book("Harry Potter and the Goblet of Fire", "rgb(66, 135, 245)", 5,
    "Harry competes in the dangerous Triwizard Tournament, facing new magical challenges.")
];

// Shelf 2 books
var shelf2 = [
  new Book("Harry Potter and the Order of the Phoenix", "rgb(192, 152, 22)", 3,
    "Harry forms Dumbledore’s Army and fights back against the rising darkness."),
  new Book("Harry Potter and the Half-Blood Prince", "rgb(255, 255, 0)", 4,
    "Secrets about Voldemort’s past unfold as Harry learns from Dumbledore."),
  new Book("Harry Potter and the Deathly Hallows Part 1", "rgb(160, 32, 240)", 5,
    "Harry, Ron, and Hermione go on a dangerous mission to destroy Horcruxes."),
  new Book("Harry Potter and the Deathly Hallows Part 2", "rgb(0, 0, 139)", 5,
    "The final battle for Hogwarts begins — good vs evil in a thrilling conclusion.")
];

// -------------------------
// DOM ELEMENTS
// -------------------------
// Cache DOM elements for later use
var bookshelfDiv = document.getElementById("bookshelf"); // Container for book cards
var detailsDiv = document.getElementById("book-details"); // Book details section
var titleEl = document.getElementById("book-title"); // Title in details section
var descEl = document.getElementById("book-description"); // Description in details section
var backBtn = document.getElementById("back-btn"); // Back button in details view

// -------------------------
// RENDER BOOKS FUNCTION
// -------------------------
// Displays all books on the bookshelf
function renderBooks() {
  bookshelfDiv.innerHTML = ""; // Clear current books
  var allBooks = shelf1.concat(shelf2); // Combine shelves

  for (var i = 0; i < allBooks.length; i++) {
    var book = allBooks[i];

    // Create book card
    var div = document.createElement("div");
    div.className = "book";
    div.style.backgroundColor = book.color; // Set card color
    div.innerHTML =
      "<h4>" + book.title + "</h4>" +
      "<div class='stars'>" + "⭐".repeat(book.stars) + "</div>"; // Display stars

    // Add click event to show book details
    (function (b) {
      div.onclick = function () {
        showBookDetails(b);
      };
    })(book);

    // Add book card to bookshelf
    bookshelfDiv.appendChild(div);
  }
}

// -------------------------
// SHOW BOOK DETAILS
// -------------------------
// Displays details of a clicked book
function showBookDetails(book) {
  bookshelfDiv.classList.add("hidden"); // Hide bookshelf
  detailsDiv.classList.remove("hidden"); // Show details section
  titleEl.textContent = book.title; // Set title
  descEl.textContent = book.description; // Set description
}

// -------------------------
// BACK BUTTON
// -------------------------
// Click to return to bookshelf view
backBtn.onclick = function () {
  detailsDiv.classList.add("hidden"); // Hide details
  bookshelfDiv.classList.remove("hidden"); // Show bookshelf
};

// -------------------------
// INITIAL RENDER
// -------------------------
renderBooks(); // Render books when page loads

// -------------------------
// SEARCH FEATURE
// -------------------------
// Filter books by title as user types
var searchBar = document.getElementById("search-bar");

searchBar.addEventListener("keyup", function () {
  var term = searchBar.value.toLowerCase(); // Convert input to lowercase
  var allBooks = shelf1.concat(shelf2); // Combine shelves
  var filtered = allBooks.filter(function (b) {
    return b.title.toLowerCase().includes(term); // Filter titles
  });

  // Render filtered books
  bookshelfDiv.innerHTML = "";
  for (var i = 0; i < filtered.length; i++) {
    var book = filtered[i];
    var div = document.createElement("div");
    div.className = "book";
    div.style.backgroundColor = book.color;
    div.innerHTML =
      "<h4>" + book.title + "</h4>" +
      "<div class='stars'>" + "⭐".repeat(book.stars) + "</div>";

    // Add click to show details
    (function (b) {
      div.onclick = function () {
        showBookDetails(b);
      };
    })(book);

    bookshelfDiv.appendChild(div);
  }
});

// -------------------------
// DARK / LIGHT MODE
// -------------------------
// Toggle dark mode and update button text
var toggleModeBtn = document.getElementById("toggle-mode");

toggleModeBtn.onclick = function () {
  document.body.classList.toggle("dark"); // Add/remove 'dark' class on body
  toggleModeBtn.textContent = 
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode"; // Update button
};