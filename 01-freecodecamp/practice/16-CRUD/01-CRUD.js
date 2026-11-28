/* let items = [];

// Create
function createItem(item) {
  items.push(item);
}

// Read
function readItems() {
  return items;
}

// Update
function updateItem(index, newItem) {
  items[index] = newItem;
}

// Delete
function deleteItem(index) {
  items.splice(index, 1);
}

// Example Usage
createItem("Book");
console.log(readItems()); // ['Book']
updateItem(0, "Magazine");
console.log(readItems()); // ['Magazine']
deleteItem(0);
console.log(readItems()); // []
 */

/* // Store the user's theme preference
localStorage.setItem("theme", "dark");

// Retrieve the stored theme preference
const userTheme = localStorage.getItem("theme");
console.log(userTheme); // 'dark'

// Remove the theme preference
localStorage.removeItem("theme");

// Clear all localStorage data
localStorage.clear(); */

// Store data in sessionStorage
sessionStorage.setItem("currentUser", "JohnDoe");

// Retrieve the stored data
const user = sessionStorage.getItem("currentUser");
console.log(user); // 'JohnDoe'

// Remove a specific key from sessionStorage
sessionStorage.removeItem("currentUser");

// Clear all sessionStorage data
sessionStorage.clear();
