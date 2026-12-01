/* ==========================================================================
   MyStyle – Personal Digital Wardrobe
   Developer: Saida Nachit

   STATUS (Milestone 3): PLANNED WORK ONLY.
   This file contains implementation steps written as comments. No behaviour
   is implemented yet, so the buttons and form on the page do not work.
   Completed code will replace these comments for the final submission.

   Approved scope: F1 Add clothes, F2 Manage wardrobe (filter + delete),
   F5 Favorite items (+ Favorites Only), Clear Everything.
   Sections follow the Milestone 2 architecture plan (Section 5).
   ========================================================================== */


/* --------------------------------------------------------------------------
   1. VARIABLES AND OBJECTS (application data and state)
   -------------------------------------------------------------------------- */
// const STORAGE_KEY = "mtm6302-mystyle-nach0012";   // project-specific Local Storage key
// const MAX_NAME_LENGTH = 40;                       // client-confirmed limit
// const CATEGORIES = ["top", "bottom", "shoes"];    // allowed category values
// const CATEGORY_LABELS = { top: "Tops", bottom: "Bottoms", shoes: "Shoes" };  // group headings
//
// let clothes = [];               // array of clothing objects (saved)
// let wardrobeFilter = "all";     // "all" | "top" | "bottom" | "shoes" (not saved)
// let showFavoritesOnly = false;  // Favorites Only checkbox (not saved)
//
// Shape of one clothing object:
// {
//   id: "c-1732400000000-k3",   // string, unique and stable
//   name: "Cream sweater",      // string, trimmed, 1–40 characters
//   category: "top",            // "top" | "bottom" | "shoes"
//   isFavorite: false           // boolean, starts false
// }


/* --------------------------------------------------------------------------
   2. DOM ELEMENT REFERENCES (kept separate from application data)
   -------------------------------------------------------------------------- */
// const $addForm          = document.querySelector("#add-item-form");
// const $nameInput        = document.querySelector("#item-name");
// const $categorySelect   = document.querySelector("#item-category");
// const $addMessage       = document.querySelector("#add-message");
// const $filterButtons    = document.querySelector("#filter-buttons");
// const $favoritesOnly    = document.querySelector("#favorites-only");
// const $wardrobeMessage  = document.querySelector("#wardrobe-message");
// const $wardrobeList     = document.querySelector("#wardrobe-list");
// const $emptyWardrobe    = document.querySelector("#empty-wardrobe");
// const $emptyFilter      = document.querySelector("#empty-filter");
// const $emptyFavorites   = document.querySelector("#empty-favorites");
// const $clearAllBtn      = document.querySelector("#clear-all-btn");


/* --------------------------------------------------------------------------
   3. SHARED HELPER FUNCTIONS
   -------------------------------------------------------------------------- */
// function createId()
// 1. Return a string like "c-" + Date.now() + "-" + a short random string
//    (e.g. Math.random().toString(36).slice(2, 6)) so every item has a unique id.

// function cleanName(text)
// 1. Return the text with spaces removed from the start and end (text.trim()).
// 2. Used by F1 so the same rule is applied everywhere.

// function getVisibleItems()
// 1. Start with all items in clothes.
// 2. If wardrobeFilter is not "all", keep only items whose category === wardrobeFilter.
// 3. If showFavoritesOnly is true, keep only items where isFavorite === true.
// 4. Return the resulting array (used by renderWardrobe).

// function showMessage($el, text, type)
// 1. Set $el.textContent to text.
// 2. Remove the classes "message--success" and "message--error" from $el.
// 3. Add "message--success" if type is "success", otherwise "message--error".
// 4. Because $el has aria-live="polite", screen readers announce the message.

// function clearMessage($el)
// 1. Set $el.textContent to "" (the CSS hides empty messages) and remove both classes.


/* --------------------------------------------------------------------------
   4. LOCAL STORAGE
   -------------------------------------------------------------------------- */
// function saveData()
// 1. localStorage.setItem(STORAGE_KEY, JSON.stringify(clothes)).

// function loadData()
// 1. const saved = localStorage.getItem(STORAGE_KEY).
// 2. If saved is null, leave clothes as [] and stop (first visit).
// 3. Otherwise, inside try { }:
//    a. const parsed = JSON.parse(saved).
//    b. If Array.isArray(parsed), keep only objects with a string id, a non-empty
//       name, a category included in CATEGORIES, and set isFavorite to a boolean;
//       assign the result to clothes.
// 4. In catch { }, leave clothes as [] so a damaged value does not break the page.
// 5. Filters are NOT restored: wardrobeFilter stays "all", showFavoritesOnly stays false
//    (client decision).


/* --------------------------------------------------------------------------
   5. UPDATING THE DOM
   -------------------------------------------------------------------------- */
// function renderWardrobe()
// 1. Update the filter buttons: for each button in $filterButtons, add class
//    "is-active" and aria-pressed="true" if its data-filter === wardrobeFilter,
//    otherwise remove the class and set aria-pressed="false".
// 2. Set $favoritesOnly.checked = showFavoritesOnly.
// 3. Hide all three empty states and clear $wardrobeList.innerHTML.
// 4. If clothes.length === 0: show $emptyWardrobe (welcome + "Your wardrobe is empty…")
//    and stop.
// 5. const items = getVisibleItems().
// 6. If items.length === 0:
//    a. If showFavoritesOnly is true, show $emptyFavorites ("No favorite items yet.").
//    b. Otherwise show $emptyFilter ("No clothes in this category yet.").
//    c. Stop.
// 7. Decide which groups to draw:
//    - If wardrobeFilter is "all", use all CATEGORIES (Tops, Bottoms, Shoes) —
//      client asked for clothes grouped by category in the All view.
//    - Otherwise use only [wardrobeFilter].
// 8. For each category in that list:
//    a. const groupItems = items.filter(item => item.category === category).
//    b. If groupItems is empty, skip this group (don't draw an empty heading).
//    c. Create <section class="group"> with <h3 class="group-title"> = CATEGORY_LABELS[category]
//       and a <ul class="card-list">.
//    d. For each item create <li class="card"> (add "is-favorite" when isFavorite) with:
//       - <h4 class="card-name"> = item.name (set with textContent, never innerHTML)
//       - <p class="card-category"> = "Top" / "Bottom" / "Shoes"
//       - if isFavorite, <p class="card-fav-label">♥ Favorite</p>
//       - a Favorite button: data-action="favorite", data-id=item.id,
//         aria-pressed = isFavorite, text "♥ Remove Favorite" or "♡ Favorite"
//       - a Delete button: data-action="delete", data-id=item.id, text "Delete"
//    e. Append the section to $wardrobeList.


/* --------------------------------------------------------------------------
   6. EVENT HANDLERS (core interactions)
   -------------------------------------------------------------------------- */

// F1 – When the Add Clothes form is submitted: handleAddItem(event)
// 1. event.preventDefault() so the page does not reload.
// 2. const name = cleanName($nameInput.value); const category = $categorySelect.value.
// 3. Remove the "is-invalid" class from both fields and clear $addMessage.
// 4. If name === "" or category === "":
//    a. Add "is-invalid" to each empty field.
//    b. showMessage($addMessage, "Enter a name and choose a category", "error").
//    c. Move focus to the first invalid field. Stop (keep what the user typed;
//       nothing is added or saved).
// 5. If name.length > MAX_NAME_LENGTH:
//    a. Add "is-invalid" to $nameInput.
//    b. showMessage($addMessage, "Use 40 characters or fewer", "error"). Focus it. Stop.
// 6. Create { id: createId(), name, category, isFavorite: false }.
// 7. clothes.push(newItem). (Duplicate names are allowed – each has its own id.)
// 8. renderWardrobe().
// 9. saveData().
// 10. $addForm.reset() and $nameInput.focus().
// 11. showMessage($addMessage, "Clothing item added", "success").
//     If the new item is hidden by the current filter/Favorites Only, use
//     "Clothing item added (hidden by current filter)" instead.

// F2 – When a filter button is clicked: handleFilterClick(event)
// 1. const button = event.target.closest("[data-filter]"); if none, stop.
// 2. const value = button.dataset.filter.
// 3. If value is not "all" and not in CATEGORIES, stop.
// 4. wardrobeFilter = value.
// 5. renderWardrobe(). (Nothing is saved – filters are not remembered.)

// F2 / F5 – When anything inside the wardrobe list is clicked: handleWardrobeClick(event)
// 1. const button = event.target.closest("[data-action]"); if none, stop.
// 2. const id = button.dataset.id.
// 3. If button.dataset.action === "delete", call deleteItem(id).
// 4. If button.dataset.action === "favorite", call toggleFavorite(id).
//    (One listener on $wardrobeList handles cards that are created later.)

// F2 – deleteItem(id)
// 1. const item = clothes.find(c => c.id === id); if not found, stop.
// 2. If !confirm(`Delete “${item.name}”? This cannot be undone.`), stop – nothing changes.
// 3. clothes = clothes.filter(c => c.id !== id).
// 4. renderWardrobe().
// 5. saveData().
// 6. showMessage($wardrobeMessage, "Item deleted", "success").

// F5 – toggleFavorite(id)
// 1. const item = clothes.find(c => c.id === id); if not found, stop.
// 2. item.isFavorite = !item.isFavorite.
// 3. renderWardrobe() (button text, heart and label change; in Favorites Only view
//    an unmarked item disappears).
// 4. saveData().
// 5. Move focus back to the same item's Favorite button if it is still shown
//    (find it with $wardrobeList.querySelector(`[data-action="favorite"][data-id="${id}"]`)).

// F5 – When the Favorites Only checkbox changes: handleFavoritesFilter(event)
// 1. showFavoritesOnly = event.target.checked.
// 2. renderWardrobe(). (Works together with the category filter. Nothing is saved.)

// Clear Everything – When the button is clicked: handleClearAll()
// 1. If clothes.length === 0, showMessage($wardrobeMessage, "There is nothing to clear", "error")
//    and stop.
// 2. If !confirm("Delete all clothes? This cannot be undone."), stop – nothing changes.
// 3. localStorage.removeItem(STORAGE_KEY)  (only this app's key).
// 4. clothes = []; wardrobeFilter = "all"; showFavoritesOnly = false.
// 5. renderWardrobe() – shows the welcome / empty wardrobe state.
// 6. clearMessage($addMessage); showMessage($wardrobeMessage, "Everything cleared", "success").
// 7. Do NOT call saveData() here, so a refresh still shows the empty wardrobe.


/* --------------------------------------------------------------------------
   7. DOM EVENT LISTENERS (no inline event attributes)
   -------------------------------------------------------------------------- */
// $addForm.addEventListener("submit", handleAddItem);
// $filterButtons.addEventListener("click", handleFilterClick);
// $wardrobeList.addEventListener("click", handleWardrobeClick);
// $favoritesOnly.addEventListener("change", handleFavoritesFilter);
// $clearAllBtn.addEventListener("click", handleClearAll);


/* --------------------------------------------------------------------------
   8. STARTUP
   -------------------------------------------------------------------------- */
// function init()
// 1. loadData() – check Local Storage for saved clothes and restore them when present.
// 2. Attach the event listeners from section 7.
// 3. renderWardrobe() – replaces the representative cards in index.html with the
//    user's real items, or shows the welcome / empty state on a first visit.
//
// init();   // runs once; the script is loaded just before </body>
