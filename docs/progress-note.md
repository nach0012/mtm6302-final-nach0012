# Milestone 3 Progress Note – MyStyle

Developer: Saida Nachit · Date: December 1, 2026

## 1. Completed interface work

- **index.html**: complete page structure for the approved scope:
  - Header with the title "MyStyle" and "Your wardrobe, your style".
  - **Add Clothes** form (F1): labelled *Clothing name* input with help text, labelled *Category* select (Top, Bottom, Shoes), **Add Item** button, and a feedback area (`#add-message`, `aria-live="polite"`).
  - **My Wardrobe** (F2 + F5): All / Tops / Bottoms / Shoes filter buttons (`aria-pressed`), **Favorites Only** checkbox, a feedback area (`#wardrobe-message`), three empty-state messages, and representative clothing cards grouped under Tops, Bottoms and Shoes. Each card has a name, category, a text label "♥ Favorite" when it is a favorite, a **Favorite / Remove Favorite** button and a **Delete** button.
  - **Clear Everything** button with help text at the bottom.
  - `js/app.js` linked immediately before `</body>`.
- **css/style.css**: the client's palette (cream, beige, white, soft brown), rounded cards, clear spacing; success and error message styles; invalid-field style; empty-state style; visible focus outline on every control; 44 px tap-friendly buttons.
  - Phone: one column.
  - 640 px and up: clothing groups in two columns.
  - 960 px and up: Add Clothes on the left, My Wardrobe on the right, groups in three columns (Tops, Bottoms, Shoes).
- **js/app.js**: implementation steps written as comments, organized in the same sections as the Milestone 2 plan: variables and objects, DOM references, helpers, Local Storage, DOM updates, event handlers, event listeners, startup.

**Implemented interactions: none yet.** The buttons, form and checkbox are not working in this prototype. All behaviour is planned in `js/app.js` for the final submission.

## 2. Interface states and how to inspect them

The normal published screen shows representative data only. The other states are prepared in the markup and CSS, and shown in screenshots in [`docs/states`](states/):

| State | Screenshot | Markup / style in the code |
|---|---|---|
| Normal (phone) | [normal-narrow.png](states/normal-narrow.png) | Published page at a narrow width |
| Normal (desktop) | [normal-wide.png](states/normal-wide.png) | Published page at a wide width |
| Initial / empty wardrobe | [initial-empty.png](states/initial-empty.png) | `#empty-wardrobe` (has `hidden`) |
| Success (add) | [success-add.png](states/success-add.png) | `#add-message` + class `message--success` |
| Success (delete) | [success-delete.png](states/success-delete.png) | `#wardrobe-message` + class `message--success` |
| Error (missing info) | [error.png](states/error.png) | `#add-message` + class `message--error`; fields + class `is-invalid` |
| Empty filter | [empty-filter.png](states/empty-filter.png) | `#empty-filter` (has `hidden`) |
| No favorites | [empty-favorites.png](states/empty-favorites.png) | `#empty-favorites` (has `hidden`) |
| Keyboard focus | [keyboard-focus.png](states/keyboard-focus.png) | `:focus-visible` outline |

**To inspect a state in the browser:** open the published page, open DevTools (F12) → Elements, then:
- empty states: remove the `hidden` attribute from `#empty-wardrobe`, `#empty-filter` or `#empty-favorites` (and delete the cards in `#wardrobe-list` to see it alone);
- messages: type text into `#add-message` or `#wardrobe-message` and add the class `message--success` or `message--error`.

The delete and Clear Everything confirmations use the browser's built-in `confirm()` dialog, so they have no custom markup. A loading state is not needed because no outside data is fetched.

## 3. Changes from the plan and reasons

- **Colours:** the wireframes were grey; the prototype uses the client's requested cream, beige, white and soft brown palette.
- **Help text added:** "Required. Up to 40 characters." under the name field (client confirmed the 40-character limit) and a short note under Clear Everything explaining it asks for confirmation.
- **Filter buttons wrap** onto two rows on narrow phones so there is no horizontal scrolling.
- **Card buttons** sit below the item name instead of to the right, so long names have room on all screen sizes.
- **Tablet layout:** a two-column grid between 640 px and 960 px was added between the phone and desktop layouts.
- **"There is nothing to clear"** message planned when Clear Everything is clicked with an empty wardrobe.
- **No images:** the optional picture was removed in the approved scope change, so there are no images needing alternative text.

## 4. Remaining JavaScript tasks (build order)

1. Data variables, `saveData()` and `loadData()` – check: saved test data restores after refresh.
2. `renderWardrobe()` with grouping and empty states – check: cards drawn from data replace the representative cards.
3. F1 `handleAddItem()` with validation – check: valid item appears under its category and survives refresh; blank or 41-character name shows an error and adds nothing.
4. F2 `handleFilterClick()` and `deleteItem()` – check: filters show only matching items; delete removes the item after confirm; Cancel keeps it.
5. F5 `toggleFavorite()` and `handleFavoritesFilter()` – check: button text changes, favorites survive refresh, "No favorite items yet." shows when needed.
6. `handleClearAll()` – check: everything is removed and stays empty after refresh; Cancel keeps data.
7. Run the Milestone 2 test plan (T1–T18), fix, retest, test the published site; README technical summary and reflection.

## 5. Known issues and checks performed

**Known issues**
- No JavaScript behaviour yet (planned, see section 4). Clicking buttons does nothing.
- The representative cards are fixed HTML; they will be replaced by saved data in the final version.

**Checks performed (local, December 1)**
- Narrow (390 px) and wide (1440 px): layout correct, no horizontal scrolling.
- Keyboard: Tab moves through the name field, category, Add Item, filters, Favorites Only, each card's buttons and Clear Everything in page order, with a visible focus outline.
- Labels: every input and select has a visible `<label>`; actions use real `<button>` elements.
- Browser console: no errors; `js/app.js` loads (comments only).

**Published site check** (GitHub Pages, December 1): ☑ page loads ☑ styles load ☑ script loads with no console errors ☑ narrow and wide layouts checked

## 6. Client communication and decisions

- Nov 24: client answered my clarification questions (group clothes by category in the All view, 40-character limit, always start on All with Favorites Only off). All are reflected in the prototype.
- Nov 24: instructor-approved scope change, agreed by the client: remove the picture, Create an Outfit and Surprise Me; keep F1 and F2; favorites apply to clothing items (F5).
- Dec 1, ~1:10 AM: shared the published prototype link with the client and asked for feedback.
- Dec 1, ~4:25 PM: client replied that she likes the cream and brown colours and the overall design direction, and requested no changes. Decision: keep the current design and continue with the JavaScript for the final submission.

Full log: [communication-log.md](communication-log.md)
