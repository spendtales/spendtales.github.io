# Contingent Labor Visual + Tools Upgrade
SAFE PATCH: contains no root index.html, no homepage assets, no workflow, no README replacement, and no Excel workbook.

Upload these folders to repository root, letting matching files be replaced:
- assets/css/category.css
- assets/css/tools.css
- assets/js/category.js
- assets/js/tools.js
- categories/contingent-labor/tools/index.html
- data/contingent-labor/suppliers.js

This patch upgrades only Contingent Labor category presentation and browser tools.

Supplier logo URLs are sourced from provider/brand domains where available and fall back to initials if an external logo cannot load. For a later hardening release, download approved brand assets to assets/images/suppliers/ and replace the URLs with local paths.
