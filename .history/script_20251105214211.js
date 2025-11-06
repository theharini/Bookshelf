// -------------------------
// BOOK CONSTRUCTOR FUNCTION
// -------------------------
function Book(title, color, stars, description) {
  this.title = title;
  this.color = color;
  this.stars = stars;
  this.description = description;
}

// -------------------------
// CREATE BOOK OBJECTS
// -------------------------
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
var bookshelfDiv = document.getElementById("bookshelf");
var detailsDiv = document.getElementById("book-details");
var titleEl = document.getElementById("book-title");
var descEl = document.getElementById("book-description");
var backBtn = document.getElementById("back-btn");

// -------------------------
// RENDER BOOKS
// -------------------------
function renderBooks() {
  bookshelfDiv.innerHTML = "";
  var allBooks = shelf1.concat(shelf2);

  for (var i = 0; i < allBooks.length; i++) {
    var book = allBooks[i];
    var div = document.createElement("div");
    div.className = "book";
    div.style.backgroundColor = book.color;
    div.innerHTML =
      "<h4>" + book.title + "</h4>" +
      "<div class='stars'>" + "⭐".repeat(book.stars) + "</div>";

    (function (b) {
      div.onclick = function () {
        showBookDetails(b);
      };
    })(book);

    bookshelfDiv.appendChild(div);
  }
}

// -------------------------
// SHOW BOOK DETAILS
// -------------------------
function showBookDetails(book) {
  bookshelfDiv.classList.add("hidden");
  detailsDiv.classList.remove("hidden");
  titleEl.textContent = book.title;
  descEl.textContent = book.description;
}

// -------------------------
// BACK BUTTON
// -------------------------
backBtn.onclick = function () {
  detailsDiv.classList.add("hidden");
  bookshelfDiv.classList.remove("hidden");
};

// -------------------------
// INITIAL RENDER
// -------------------------
renderBooks();


// -------------------------
// SEARCH FEATURE
// -------------------------
var searchBar = document.getElementById("search-bar");

searchBar.addEventListener("keyup", function () {
  var term = searchBar.value.toLowerCase();
  var allBooks = shelf1.concat(shelf2);
  var filtered = allBooks.filter(function (b) {
    return b.title.toLowerCase().includes(term);
  });

  bookshelfDiv.innerHTML = "";
  for (var i = 0; i < filtered.length; i++) {
    var book = filtered[i];
    var div = document.createElement("div");
    div.className = "book";
    div.style.backgroundColor = book.color;
    div.innerHTML =
      "<h4>" + book.title + "</h4>" +
      "<div class='stars'>" + "⭐".repeat(book.stars) + "</div>";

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
var toggleModeBtn = document.getElementById("toggle-mode");

toggleModeBtn.onclick = function () {
  document.body.classList.toggle("dark");
  toggleModeBtn.textContent = 
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
};
