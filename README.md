# Surya Portfolio — Structural & BIM Engineering

International portfolio and inquiry site for Surya, built with static HTML/CSS/JS and a zero-dependency PowerShell 5.1 local HTTP server (`server.ps1`).

## Project Structure

- `index.html` — Portfolio page with `#contact` section and **Request Interview / Send Inquiry** form (`#contactForm`)
- `styles.css` — Responsive styling including dark navy/steel-blue `.contact-box` and `@media print` rules (hides interactive form for clean PDF/print export)
- `script.js` — Client-side form validation, `POST /api/contact` submission, loading/success/error states, and form reset
- `assets/` — Portfolio project imagery (`.avif`, `.jpg`)
- `server.ps1` — Local PowerShell 5.1 `HttpListener` server for static files and contact API
- `data/inquiries.json` — Local JSON store created automatically when inquiries are submitted

## Running Locally

Start the local server from the project root (`C:\Users\Surya\.gemini\antigravity\scratch\surya-portfolio`):

```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```

Once running, open:

- Portfolio: `http://localhost:8085/`
- Health check: `http://localhost:8085/api/health`

Press `Ctrl+C` in the terminal to stop the server.

## API Endpoints

### `GET /api/health`

Returns server health status:

```json
{
  "status": "ok",
  "service": "surya-portfolio"
}
```

### `POST /api/contact`

Submits an inquiry from the `#contactForm` UI.

- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "company": "Acme Engineering",
    "country": "United Kingdom",
    "email": "jane@example.com",
    "message": "Interested in discussing a structural BIM role."
  }
  ```
  `name`, `email`, and `message` are required (`company` and `country` are optional).
- **Responses**:
  - `201 Created`: `{"ok":true,"message":"Inquiry saved"}` — appends the entry with an ISO-8601 UTC `createdAt` timestamp and `id` to `data/inquiries.json`.
  - `400 Bad Request`: Returned when required fields are missing or JSON is invalid.

## Deploying the Static Front-End Abroad

The front-end (`index.html`, `styles.css`, `script.js`, and `assets/`) is 100% static and can be deployed globally on any CDN:

### GitHub Pages
1. Push the repository to GitHub (exclude `data/inquiries.json` if you want to keep local test submissions private).
2. In **Settings → Pages**, set the source branch (e.g., `main` / `/ (root)`).
3. Your site will be served at `https://<username>.github.io/<repo>/`.

### Netlify
1. Drag and drop the project folder into [Netlify Drop](https://app.netlify.com/drop) or connect your Git repository (no build command needed; publish directory: `.`).
2. **Optional form backend**: On Netlify, you can add `data-netlify="true"` to `#contactForm` or point `script.js` to a Netlify Function / Formspree endpoint.

### Vercel
1. Run `vercel` in the project directory (or import the Git repo in the Vercel dashboard with Framework Preset: **Other** and Output Directory: `.`).
2. **Optional form backend**: Add a `api/contact.js` (or `.ts`) Vercel Serverless Function to handle `POST /api/contact` in production, since `server.ps1` is for local Windows execution only.

> **Note**: When hosted on a purely static host (GitHub Pages / Netlify / Vercel without a custom `/api/contact` handler), `POST /api/contact` will return `404`/`405` unless wired to a serverless function or third-party form service (e.g., Formspree, Web3Forms, or Netlify Forms). Direct phone (`+91 88070 86860`) and email links remain functional everywhere.
