# TODO

- [x] Read existing CSS usage across components/pages (classes referenced in JS).
- [x] Design and complete `client/src/App.css` with missing styles: navbar, hero, sections, carousels, cards, modals, buttons, forms, badges, loaders, and common utility/layout.
- [x] Ensure styles align with `client/src/index.css` theme variables (dark UI) to avoid conflicts.
- [x] Run the app (npm start) and quickly verify no obvious layout/console issues.

- [ ] Add compact ingredient search input to `client/src/components/Navbar.js` that navigates to Community/Search and passes initial ingredients.
- [ ] Update navigation handling in `client/src/App.js` to support passing an optional payload/state to the target page.
- [ ] Update `client/src/pages/SearchRecipes.js` to accept `initialIngredients` and auto-run search on mount.
- [ ] Update `client/src/App.css` to style the new navbar search input responsively (align with existing navbar design).
- [ ] Run the app and verify:
  - navbar search works and lands on Search/Community with results
  - suggestion dropdown and existing community search UI still behave correctly


