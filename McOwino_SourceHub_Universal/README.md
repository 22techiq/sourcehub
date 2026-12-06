# McOwino SourceHub — Universal Embed

Reusable branded source-code purchase button for all your McOwino projects.

## What is included
- Vercel API gateway (`/api/project`, `/api/order`, `/api/status`, `/api/admin-projects`)
- Reusable browser embed (`/embed.js`)
- Configurable button text, price visibility, theme, shape, size and width
- Apps Script backend for project/order records and Google Sheets
- IntaSend checkout creation
- Google Drive ZIP mapping and Gmail delivery routine
- Success/status page

## Deployment
1. Create a Google Sheet and copy its ID.
2. Paste `apps-script/Code.gs` into Apps Script.
3. Set Script Properties: `SPREADSHEET_ID`, `SOURCEHUB_SHARED_SECRET`.
4. Run `setupSourceHub()` and authorize requested Google services.
5. Deploy as Web App, execute as you, access Anyone. Only Vercel should call it; unsigned requests are rejected.
6. Deploy this folder to Vercel.
7. Set Vercel environment variables from `.env.example`, then redeploy.
8. Register each project using the admin endpoint in `CONFIGURATION.md`.
9. Add the embed snippet to each project site.

## Embed snippet
```html
<div id="mcowino-source-purchase"></div>
<script>
window.McOwinoSourceCode = {
  projectId: "rentflow",
  apiBase: "https://sourcehub.yourdomain.com",
  buttonText: "Purchase Source Code",
  showPrice: true,
  theme: "gold",
  buttonStyle: "rounded",
  buttonSize: "large",
  buttonWidth: "full"
};
</script>
<script src="https://sourcehub.yourdomain.com/embed.js" defer></script>
```

Options: `projectId`, `apiBase`, `target`, `buttonText`, `checkoutText`, `displayName`, `description`, `formDescription`, `showPrice`, `theme` (`navy|gold|teal|black`), `buttonStyle` (`rounded|pill|square`), `buttonSize` (`small|medium|large`), `buttonWidth` (`full|auto`).

The authoritative price and ZIP file mapping come from the central project registry, never from browser configuration.
