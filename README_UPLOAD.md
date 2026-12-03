# Spend Tales Toolkit Integration

Upload the CONTENTS of this package to the repository root.

## Files added
- `downloads/Spend_Tales_Contingent_Labor_Toolkit.xlsx`
- `categories/contingent-labor/toolkit/index.html`
- `assets/toolkit-integration.css`
- `assets/toolkit-integration.js`

## One required edit to the existing Contingent Labor page
Open `categories/contingent-labor/index.html` and add these two lines immediately before `</head>` and `</body>` respectively:

Before `</head>`:
```html
<link rel="stylesheet" href="/assets/toolkit-integration.css">
```

Before `</body>`:
```html
<script src="/assets/toolkit-integration.js"></script>
```

This appends the downloadable toolkit section inside the existing `#tools` section without replacing any current category content or tools.

Suggested commit: `Add Contingent Labor Excel toolkit download`
