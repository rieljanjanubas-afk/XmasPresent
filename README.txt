# Christmas x 82nd Monthsarry Website

This corrected version uses a self-contained `index.html`: the CSS and JavaScript are embedded directly in the page, so the styling and screen transitions do not depend on separate CSS/JS files loading correctly.

## Run locally
1. Extract the entire ZIP folder.
2. Keep the `memories` folder beside `index.html`.
3. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

## Included
- Christmas greeting landing page
- Animated Christmas tree scene and gift selection
- Seven uploaded photo memories, one gift per photo
- Memory captions and next/previous navigation
- Responsive layout for mobile and desktop
- Snowfall and floating hearts

## Add more photos
1. Copy a photo into the `memories` folder.
2. Open `memories.js` in a text editor (the separate file is retained as an editable reference).
3. Add a memory entry to the `window.MEMORIES` array in `memories.js`.
4. To apply additional entries, update the matching embedded `window.MEMORIES` array in `index.html` as well.

This is a static website; it does not require a database or server.
