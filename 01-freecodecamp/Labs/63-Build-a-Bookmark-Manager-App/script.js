const mainSection = document.getElementById("main-section");
const formSection = document.getElementById("form-section");
const addBookmarkButton = document.getElementById("add-bookmark-button");
const categoryDropdown = document.getElementById("category-dropdown");
const categoryName = document.querySelectorAll(".category-name");
const closeFormButton = document.getElementById("close-form-button");
const addBookmarkButtonForm = document.getElementById(
  "add-bookmark-button-form",
);
const nameInput = document.getElementById("name");
const urlInput = document.getElementById("url");
const bookmarkListSection = document.getElementById("bookmark-list-section");
const viewCategoryButton = document.getElementById("view-category-button");
const categoryList = document.getElementById("category-list");
const closeListButton = document.getElementById("close-list-button");
const deleteBookmarkButton = document.getElementById("delete-bookmark-button");

const bookmarksArr = [];

const getBookmarks = () => {
  try {
    const extracted = JSON.parse(localStorage.getItem("bookmarks"));
    if (!Array.isArray(extracted)) {
      return [];
    }
    const isValid = extracted.every(
      (item) =>
        item &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        "name" in item &&
        "category" in item &&
        "url" in item,
    );
    return isValid ? extracted : [];
  } catch (error) {
    return [];
  }
};

const displayOrCloseForm = () => {
  mainSection.classList.toggle("hidden");
  formSection.classList.toggle("hidden");
};

addBookmarkButton.addEventListener("click", () => {
  const selectedCategory = categoryDropdown.value;
  categoryName.forEach((title) => {
    title.innerText = selectedCategory;
  });

  displayOrCloseForm();
});

closeFormButton.addEventListener("click", () => {
  displayOrCloseForm();
});

addBookmarkButtonForm.addEventListener("click", () => {
  const newBookmark = {
    name: nameInput.value,
    category: categoryDropdown.value,
    url: urlInput.value,
  };

  const bookmarks = getBookmarks();

  bookmarks.push(newBookmark);

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  nameInput.value = "";
  urlInput.value = "";
  displayOrCloseForm();
});

const displayOrHideCategory = () => {
  mainSection.classList.toggle("hidden");
  bookmarkListSection.classList.toggle("hidden");
};

const renderBookmarks = () => {
  const selectedCategory = categoryDropdown.value;
  categoryName.forEach((title) => {
    title.innerText = selectedCategory;
  });

  const filteredBookmarks = getBookmarks().filter(
    (item) => item.category === selectedCategory,
  );

  if (filteredBookmarks.length === 0) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
  } else {
    categoryList.innerHTML = filteredBookmarks
      .map(
        (bookmark) => `
          <div>
            <input type="radio" id="${bookmark.name}" value="${bookmark.name}" name="bookmarks" />
            <label for="${bookmark.name}">
              <a href="${bookmark.url}">${bookmark.name}</a>
            </label>
          </div>
        `,
      )
      .join("");
  }
};

viewCategoryButton.addEventListener("click", () => {
  renderBookmarks();
  displayOrHideCategory();
});

closeListButton.addEventListener("click", () => {
  bookmarkListSection.classList.toggle("hidden");
  mainSection.classList.toggle("hidden");
});

deleteBookmarkButton.addEventListener("click", () => {
  const selectedRadio = document.querySelector(
    'input[name="bookmarks"]:checked',
  );

  const updatedBookmarks = getBookmarks().filter(
    (item) =>
      !(
        item.name === selectedRadio.value &&
        item.category === categoryDropdown.value
      ),
  );

  localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));

  renderBookmarks();
});
