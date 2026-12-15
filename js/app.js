/* ==========================================================================
   MyStyle – Personal Digital Wardrobe
   Developer: Saida Nachit

   Approved scope: F1 Add clothes, F2 Manage wardrobe (filter + delete),
   F5 Favorite items (+ Favorites Only), Clear Everything.
   Sections follow the Milestone 2 architecture plan (Section 5).
   ========================================================================== */


/* --------------------------------------------------------------------------
   1. VARIABLES AND OBJECTS (application data and state)
   -------------------------------------------------------------------------- */
const STORAGE_KEY = "mtm6302-mystyle-nach0012";
const MAX_NAME_LENGTH = 40;
const CATEGORIES = ["top", "bottom", "shoes"];
const CATEGORY_LABELS = { top: "Tops", bottom: "Bottoms", shoes: "Shoes" };
const CATEGORY_SINGULAR = { top: "Top", bottom: "Bottom", shoes: "Shoes" };

// Array of clothing objects: { id, name, category, isFavorite }. Saved.
let clothes = [];
// View settings. Not saved – the page always starts on All (client decision).
let wardrobeFilter = "all";
let showFavoritesOnly = false;


/* --------------------------------------------------------------------------
   2. DOM ELEMENT REFERENCES (kept separate from application data)
   -------------------------------------------------------------------------- */
const $addForm = document.querySelector("#add-item-form");
const $nameInput = document.querySelector("#item-name");
const $categorySelect = document.querySelector("#item-category");
const $addMessage = document.querySelector("#add-message");
const $filterButtons = document.querySelector("#filter-buttons");
const $favoritesOnly = document.querySelector("#favorites-only");
const $wardrobeHeading = document.querySelector("#wardrobe-heading");
const $wardrobeMessage = document.querySelector("#wardrobe-message");
const $wardrobeList = document.querySelector("#wardrobe-list");
const $emptyWardrobe = document.querySelector("#empty-wardrobe");
const $emptyFilter = document.querySelector("#empty-filter");
const $emptyFavorites = document.querySelector("#empty-favorites");
const $clearAllBtn = document.querySelector("#clear-all-btn");


/* --------------------------------------------------------------------------
   3. SHARED HELPER FUNCTIONS
   -------------------------------------------------------------------------- */

// Returns a unique, stable id for a new clothing item.
function createId() {
  return "c-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
}

// Shared name rule: remove spaces at the start and end.
function cleanName(text) {
  return text.trim();
}

// Shared filter rule: items matching the category filter and Favorites Only.
function getVisibleItems() {
  return clothes.filter(function (item) {
    const matchesCategory = wardrobeFilter === "all" || item.category === wardrobeFilter;
    const matchesFavorite = !showFavoritesOnly || item.isFavorite;
    return matchesCategory && matchesFavorite;
  });
}

// Shows a success or error message in the given message element.
function showMessage($el, text, type) {
  $el.textContent = text;
  $el.classList.remove("message--success", "message--error");
  $el.classList.add(type === "success" ? "message--success" : "message--error");
}

// Hides a message (the CSS hides empty messages).
function clearMessage($el) {
  $el.textContent = "";
  $el.classList.remove("message--success", "message--error");
}

// Marks a form field as invalid or valid (style + screen reader state).
function setInvalid($field, isInvalid) {
  $field.classList.toggle("is-invalid", isInvalid);
  if (isInvalid) {
    $field.setAttribute("aria-invalid", "true");
  } else {
    $field.removeAttribute("aria-invalid");
  }
}

function findItem(id) {
  return clothes.find(function (item) {
    return item.id === id;
  });
}


/* --------------------------------------------------------------------------
   4. LOCAL STORAGE
   -------------------------------------------------------------------------- */

// Saves the clothes array under this app's own key.
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clothes));
}

// Restores saved clothes, if there are any and they can be read.
function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return; // first visit: keep the empty array
  }

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      clothes = parsed
        .filter(function (item) {
          return item &&
            typeof item.id === "string" &&
            typeof item.name === "string" &&
            item.name.trim() !== "" &&
            CATEGORIES.includes(item.category);
        })
        .map(function (item) {
          return {
            id: item.id,
            name: item.name,
            category: item.category,
            isFavorite: item.isFavorite === true
          };
        });
    }
  } catch (error) {
    clothes = []; // damaged data: start empty instead of breaking the page
  }
}


/* --------------------------------------------------------------------------
   5. UPDATING THE DOM
   -------------------------------------------------------------------------- */

// Builds one clothing card element.
function createCard(item) {
  const $card = document.createElement("li");
  $card.className = "card";
  if (item.isFavorite) {
    $card.classList.add("is-favorite");
  }

  const $info = document.createElement("div");
  $info.className = "card-info";

  const $name = document.createElement("h4");
  $name.className = "card-name";
  $name.textContent = item.name;

  const $category = document.createElement("p");
  $category.className = "card-category";
  $category.textContent = CATEGORY_SINGULAR[item.category];

  $info.append($name, $category);

  if (item.isFavorite) {
    const $favLabel = document.createElement("p");
    $favLabel.className = "card-fav-label";
    $favLabel.textContent = "♥ Favorite";
    $info.append($favLabel);
  }

  const $actions = document.createElement("div");
  $actions.className = "card-actions";

  const $favBtn = document.createElement("button");
  $favBtn.type = "button";
  $favBtn.className = "btn btn-small";
  $favBtn.dataset.action = "favorite";
  $favBtn.dataset.id = item.id;
  $favBtn.setAttribute("aria-pressed", String(item.isFavorite));
  $favBtn.textContent = item.isFavorite ? "♥ Remove Favorite" : "♡ Favorite";

  const $deleteBtn = document.createElement("button");
  $deleteBtn.type = "button";
  $deleteBtn.className = "btn btn-small btn-delete";
  $deleteBtn.dataset.action = "delete";
  $deleteBtn.dataset.id = item.id;
  $deleteBtn.textContent = "Delete";
  $deleteBtn.setAttribute("aria-label", "Delete " + item.name);

  $actions.append($favBtn, $deleteBtn);
  $card.append($info, $actions);
  return $card;
}

// Draws the wardrobe from the current data and view settings.
function renderWardrobe() {
  // Filter buttons and checkbox reflect the current state
  $filterButtons.querySelectorAll("[data-filter]").forEach(function ($btn) {
    const isActive = $btn.dataset.filter === wardrobeFilter;
    $btn.classList.toggle("is-active", isActive);
    $btn.setAttribute("aria-pressed", String(isActive));
  });
  $favoritesOnly.checked = showFavoritesOnly;

  $emptyWardrobe.hidden = true;
  $emptyFilter.hidden = true;
  $emptyFavorites.hidden = true;
  $wardrobeList.innerHTML = "";

  if (clothes.length === 0) {
    $emptyWardrobe.hidden = false;
    return;
  }

  const items = getVisibleItems();
  if (items.length === 0) {
    if (showFavoritesOnly) {
      $emptyFavorites.hidden = false;
    } else {
      $emptyFilter.hidden = false;
    }
    return;
  }

  // All view: grouped under Tops, Bottoms, Shoes (client request)
  const groups = wardrobeFilter === "all" ? CATEGORIES : [wardrobeFilter];

  groups.forEach(function (category) {
    const groupItems = items.filter(function (item) {
      return item.category === category;
    });
    if (groupItems.length === 0) {
      return;
    }

    const $group = document.createElement("section");
    $group.className = "group";
    $group.setAttribute("aria-labelledby", "group-" + category);

    const $title = document.createElement("h3");
    $title.className = "group-title";
    $title.id = "group-" + category;
    $title.textContent = CATEGORY_LABELS[category];

    const $list = document.createElement("ul");
    $list.className = "card-list";
    groupItems.forEach(function (item) {
      $list.append(createCard(item));
    });

    $group.append($title, $list);
    $wardrobeList.append($group);
  });
}


/* --------------------------------------------------------------------------
   6. EVENT HANDLERS (core interactions)
   -------------------------------------------------------------------------- */

// F1 – Add Clothes form submitted
function handleAddItem(event) {
  event.preventDefault();

  const name = cleanName($nameInput.value);
  const category = $categorySelect.value;

  setInvalid($nameInput, false);
  setInvalid($categorySelect, false);
  clearMessage($addMessage);

  if (name === "" || category === "") {
    if (name === "") {
      setInvalid($nameInput, true);
    }
    if (category === "") {
      setInvalid($categorySelect, true);
    }
    showMessage($addMessage, "Enter a name and choose a category", "error");
    (name === "" ? $nameInput : $categorySelect).focus();
    return;
  }

  if (name.length > MAX_NAME_LENGTH) {
    setInvalid($nameInput, true);
    showMessage($addMessage, "Use 40 characters or fewer", "error");
    $nameInput.focus();
    return;
  }

  const newItem = { id: createId(), name: name, category: category, isFavorite: false };
  clothes.push(newItem);

  renderWardrobe();
  saveData();

  $addForm.reset();
  $nameInput.focus();
  clearMessage($wardrobeMessage);

  const isHidden = !getVisibleItems().includes(newItem);
  showMessage(
    $addMessage,
    isHidden ? "Clothing item added (hidden by current filter)" : "Clothing item added",
    "success"
  );
}

// F2 – Filter button clicked
function handleFilterClick(event) {
  const $btn = event.target.closest("[data-filter]");
  if (!$btn) {
    return;
  }

  const value = $btn.dataset.filter;
  if (value !== "all" && !CATEGORIES.includes(value)) {
    return;
  }

  wardrobeFilter = value;
  renderWardrobe();
}

// F2 / F5 – Click inside the wardrobe list (event delegation)
function handleWardrobeClick(event) {
  const $btn = event.target.closest("[data-action]");
  if (!$btn) {
    return;
  }

  const id = $btn.dataset.id;
  if ($btn.dataset.action === "delete") {
    deleteItem(id);
  } else if ($btn.dataset.action === "favorite") {
    toggleFavorite(id);
  }
}

// F2 – Delete one item after confirmation
function deleteItem(id) {
  const item = findItem(id);
  if (!item) {
    return;
  }

  if (!confirm("Delete “" + item.name + "”? This cannot be undone.")) {
    return;
  }

  clothes = clothes.filter(function (c) {
    return c.id !== id;
  });

  renderWardrobe();
  saveData();
  clearMessage($addMessage);
  showMessage($wardrobeMessage, "Item deleted", "success");
  $wardrobeHeading.focus(); // keep keyboard focus in the wardrobe
}

// F5 – Mark or unmark an item as favorite
function toggleFavorite(id) {
  const item = findItem(id);
  if (!item) {
    return;
  }

  item.isFavorite = !item.isFavorite;
  renderWardrobe();
  saveData();

  const $sameBtn = $wardrobeList.querySelector('[data-action="favorite"][data-id="' + id + '"]');
  if ($sameBtn) {
    $sameBtn.focus();
  } else {
    $wardrobeHeading.focus(); // card hidden by Favorites Only
  }
}

// F5 – Favorites Only checkbox changed
function handleFavoritesFilter(event) {
  showFavoritesOnly = event.target.checked;
  renderWardrobe();
}

// Clear Everything – remove all saved clothes after confirmation
function handleClearAll() {
  if (clothes.length === 0) {
    showMessage($wardrobeMessage, "There is nothing to clear", "error");
    return;
  }

  if (!confirm("Delete all clothes? This cannot be undone.")) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY); // only this app's key
  clothes = [];
  wardrobeFilter = "all";
  showFavoritesOnly = false;

  renderWardrobe();
  clearMessage($addMessage);
  showMessage($wardrobeMessage, "Everything cleared", "success");
  // Not saved again, so a refresh still shows the empty wardrobe.
}


/* --------------------------------------------------------------------------
   7. STARTUP AND EVENT LISTENERS
   -------------------------------------------------------------------------- */
function init() {
  loadData();

  $addForm.addEventListener("submit", handleAddItem);
  $filterButtons.addEventListener("click", handleFilterClick);
  $wardrobeList.addEventListener("click", handleWardrobeClick);
  $favoritesOnly.addEventListener("change", handleFavoritesFilter);
  $clearAllBtn.addEventListener("click", handleClearAll);

  renderWardrobe();
}

init();
