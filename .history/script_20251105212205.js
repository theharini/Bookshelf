// -------------------------
// BOOK CONSTRUCTOR
// -------------------------
function Book(title, color, stars, description) {
  this.title = title;
  this.color = color;
  this.stars = stars;
  this.description = description;
}

// -------------------------
// INITIAL BOOKS
// -------------------------
var books = [
  new Book("Harry Potter and the Sorcerer's Stone", "rgb(267, 35, 7)", 4, "The first adventure of Harry Potter."),
  new Book("Harry Potter and the Chamber of Secrets", "rgb(29, 152, 22)", 3, "Harry returns to Hogwarts."),
  new Book("Harry Potter and the Prisoner of Azkaban", "rgb(255, 192, 203)", 4, "Harry learns about Sirius Black."),
  new Book("Harry Potter and the Goblet of Fire", "rgb(66, 135, 245)", 5, "Harry competes in the Triwizard Tournament."),
];

// -------------------------
// ELEMENTS
// -------------------------
var shelf = document.getElementById("bookshelf");
var details = document.getElementById("book-details");
var titleEl = document.getElementById("book-title");
var descEl = document.getElementById("book-description");
var backBtn = document.getElementById("back-btn");
var search = document.getElementById("search");
var randomBtn = document.getElementById("random-btn");
var toggleMode = document.getElementById("toggle-mode");
var addBtn = document.getElementById("add-btn");

// -------------------------
// RENDER BOOKS
// -------------------------
function renderBooks(list) {
  shelf.innerHTML = "";
  for (var i = 0; i < list.length; i++) {
    var b = list[i];
    var div = document.createElement("div");
    div.className = "book";
    div.style.backgroundColor = b.color;
    div.setAttribute("data-desc", b.description.substring(0, 40) + "...");
    div.innerHTML = "<h4>" + b.title + "</h4><div class='stars'>" + "⭐".repeat(b.stars) + "</div>";

    (function(book) {
      div.onclick = function() {
        showBook(book);
      };
    })(b);

    shelf.appendChild(div);
  }
}

// -------------------------
// SHOW DETAILS
// -------------------------
function showBook(book) {
  shelf.classList.add("hidden");
  details.classList.remove("hidden");
  titleEl.textContent = book.title;
  descEl.textContent = book.description;
}

// -------------------------
// BACK BUTTON
// -------------------------
backBtn.onclick = function() {
  details.classList.add("hidden");
  shelf.classList.remove("hidden");
};

// -------------------------
// SEARCH FUNCTION
// -------------------------
search.onkeyup = function() {
  var term = search.value.toLowerCase();
  var filtered = books.filter(function(b) {
    return b.title.toLowerCase().includes(term);
  });
  renderBooks(filtered);
};

// -------------------------
// RANDOM BOOK FEATURE
// -------------------------
randomBtn.onclick = function() {
  var random = books[Math.floor(Math.random() * books.length)];
  showBook(random);
};

// -------------------------
// ADD BOOK FEATURE
// -------------------------
addBtn.onclick = function() {
  var title = document.getElementById("new-title").value;
  var color = document.getElementById("new-color").value;
  var stars = parseInt(document.getElementById("new-stars").value);
  var desc = document.getElementById("new-desc").value;

  if (title && color && stars && desc) {
    var newBook = new Book(title, color, stars, desc);
    books.push(newBook);
    renderBooks(books);

    // clear form
    document.getElementById("new-title").value = "";
    document.getElementById("new-color").value = "";
    document.getElementById("new-stars").value = "";
    document.getElementById("new-desc").value = "";
    alert("✅ Book added successfully!");
  } else {
    alert("⚠️ Please fill all fields!");
  }
};

// -------------------------
// DARK/LIGHT MODE TOGGLE
// -------------------------
toggleMode.onclick = function() {
  document.body.classList.toggle("dark");
  toggleMode.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
};

// -------------------------
// INITIAL DISPLAY
// -------------------------
renderBooks(books);
