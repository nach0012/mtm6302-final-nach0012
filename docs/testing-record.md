# Testing Record – MyStyle

Developer: Saida Nachit · Date: December 6, 2026 · Browser: Google Chrome · Method: scripted browser session (Playwright) on a local server, recording the visible results of each action

Test IDs follow the Milestone 2 test plan. T15b and T19 were added during development.

| ID | Feature | Starting condition | Action | Expected result | Actual result | Outcome |
|---|---|---|---|---|---|---|
| T1 | F1 | Empty wardrobe. | Enter “Cream sweater”, choose Top, click Add Item. | Card “Cream sweater – Top” under Tops; “Clothing item added”; form cleared. | Card 'Cream sweater – Top' under 'Tops'; message 'Clothing item added'; name field empty. | Pass |
| T2 | F1 | One item saved. | Enter only spaces, choose Top, click Add Item. | “Enter a name and choose a category”; wardrobe and saved data unchanged. | Message 'Enter a name and choose a category'; name field marked invalid (true); still 1 card and 1 saved item. | Pass |
| T3 | F1 | One item saved. | Enter “Blue jeans”, leave Category empty, click Add Item. | Same error; typed text kept; nothing added. | Message 'Enter a name and choose a category'; typed text kept ('Blue jeans'); nothing added. | Pass |
| T4 | F1 limit | Items saved. | Add a 40-character name, then a 41-character name. | 40 is added; 41 shows “Use 40 characters or fewer” and is not added. | 40 characters added; 41 characters rejected with 'Use 40 characters or fewer'. | Pass |
| T5 | F1 repeat | Items saved. | Add “White sneakers – Shoes” twice. | Two separate cards under Shoes. | 2 separate 'White sneakers' cards with different ids. | Pass |
| T6 | F2 filter | One top, one bottom, two shoes. | Click Tops, then All. | Tops shows only the top; All shows Tops, Bottoms, Shoes groups; nothing deleted. | Tops showed ['Cream sweater']; All showed groups ['Tops', 'Bottoms', 'Shoes']; nothing deleted (4 saved). | Pass |
| T7 | F2 empty filter | Tops only. | Click Shoes. | “No clothes in this category yet.” | 'No clothes in this category yet.' shown. | Pass |
| T8 | F2 delete | Black tee and Blue jeans saved. | Click Delete on Blue jeans, OK, then refresh. | Confirm names the item; card removed; “Item deleted”; still gone after refresh. | Confirm asked 'Delete “Blue jeans”? This cannot be undone.'; card removed; 'Item deleted'; still gone after refresh. | Pass |
| T9 | F2 cancel | Black tee saved. | Click Delete, then Cancel. | Nothing changes. | Cancel kept the item; nothing changed. | Pass |
| T10 | F5 | One item saved. | Click Favorite, then click again. | “♥ Remove Favorite” + “♥ Favorite” label, then back to “♡ Favorite”; item kept. | First click: '♥ Remove Favorite' + '♥ Favorite' label (aria-pressed=true); second click: '♡ Favorite'; item kept. | Pass |
| T11 | F5 filter | One favorite, one non-favorite. | Check Favorites Only, then unmark the favorite. | Only the favorite shows; then “No favorite items yet.” | Favorites Only showed ['Black tee']; after unmarking, 'No favorite items yet.' shown. | Pass |
| T12 | F2 + F5 | Favorite top and favorite shoes. | Check Favorites Only, click Shoes. | Only the favorite shoes show. | Favorites Only + Shoes showed ['White sneakers']. | Pass |
| T13 | First load | No saved data. | Open the page. | Welcome + “Your wardrobe is empty…”, All selected, Favorites Only off. | Welcome + empty wardrobe message shown; All pressed=true; Favorites Only checked=False; 0 cards. | Pass |
| T14 | Persistence | Empty. | Add 3 items, favorite one, choose Tops + Favorites Only, refresh. | Same 3 items and favorite; view back on All, Favorites Only off. | After refresh: 3 items, favorites ['Cream sweater']; view back on All (pressed=true), Favorites Only checked=False. | Pass |
| T15 | Clear Everything | 3 items saved; another site key in storage. | Clear Everything → Cancel; again → OK; refresh. | Cancel keeps data; OK shows “Everything cleared” + empty state, still empty after refresh; other key untouched. | Cancel kept 3 items; OK showed 'Everything cleared' + empty state, still empty after refresh; app key removed; other site key kept ('keep-me'). | Pass |
| T15b | Clear Everything | Empty wardrobe. | Click Clear Everything. | “There is nothing to clear”. | With an empty wardrobe, Clear Everything showed 'There is nothing to clear'. | Pass |
| T16 | Keyboard | Empty. | Use only Tab, Enter, Space, arrows to add, favorite, filter, delete. | All controls reachable in page order with visible focus; all actions work. | Added, favorited, filtered and deleted using only the keyboard; Tab order: item-category, Add Item, All, Tops, Bottoms, Shoes, favorites-only, ♡ Favorite, Delete…; focus outline style 'solid'. | Pass |
| T17 | Narrow / wide | 3 items saved. | View at 360 px and 1280 px. | One column, no sideways scroll on phone; 3 category columns on desktop. | 360 px: page width 360 (no sideways scroll), 1 column; 1280 px: page width 1280, 3 category columns. | Pass |
| T19 | Damaged data | Saved value is not valid JSON. | Open the page. | Page loads empty, no errors. | Damaged saved value: page loaded with the empty wardrobe and no errors. | Pass |

## Fixes and retests

| Issue found | Fix | Retest |
|---|---|---|
| Browser console showed a 404 error on every load (the browser requested a missing tab icon, `favicon.ico`). | Added `<link rel="icon" href="data:,">` to `index.html`. | Dec 6: reloaded and reran all tests – no console errors; all tests pass. |

## Published site (GitHub Pages)

Tested manually in Google Chrome on December 10, 2026, after refreshing the deployed site. The developer reported that all five published-site tests passed.

| ID | Starting condition | Action | Expected result | Actual result | Outcome |
|---|---|---|---|---|---|
| T18a | Live site, no saved data | Repeat T1 (add an item) | Same result as locally | The clothing item appeared in the Tops group and the add action succeeded. | Pass |
| T18b | Live site, one item | Repeat T10 (favorite) | Same result as locally | The item was marked as a favorite and the favorite control updated. | Pass |
| T18c | Live site, 3 items | Repeat T14 (refresh) | Same result as locally | The saved clothing items and favorite selection remained after refresh. | Pass |
| T18d | Live site | Repeat T15 (Clear Everything) and check the console (F12) | Same result; no console errors | The delete-all confirmation appeared; after confirming, the items were cleared and remained cleared after refresh. The Console showed no errors. | Pass |
| T18e | Live site on a phone | Repeat T17 | One column, no sideways scrolling | The narrow-screen layout displayed as expected without horizontal scrolling. | Pass |

## Client acceptance

See [communication-log.md](communication-log.md) for the client's feedback on the final version and how it was addressed.
