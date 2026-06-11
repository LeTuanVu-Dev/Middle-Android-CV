# Lê Tuấn Vũ - Online CV

A lightweight, responsive static CV website for a Middle Android Developer. It uses only semantic HTML and CSS, so it can be hosted directly on GitHub Pages without a build step.

## Project files

```text
.
├── index.html
├── styles.css
├── Le_Tuan_Vu_Middle_Android_Developer_Final_v2.pdf
└── README.md
```

Place `Le_Tuan_Vu_Middle_Android_Developer_Final_v2.pdf` in the same directory as `index.html`. All download buttons use this exact relative path.

## Run locally

You can open `index.html` directly in a browser. For a local web server, run one of these commands from the project directory:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a GitHub repository and push these files to the repository root.
2. Open the repository on GitHub.
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and the `/(root)` folder.
6. Click **Save**.

GitHub will publish the site at:

```text
https://<username>.github.io/<repository-name>/
```

Suggested Pages settings:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/(root)**
- Enforce HTTPS: **Enabled**
- Custom domain: optional

## Update content

- Edit CV content and links in `index.html`.
- Edit colors, spacing, typography, breakpoints, and print rules in `styles.css`.
- Global design tokens are grouped in the `:root` block at the top of `styles.css`.
- The AZURA GLOBAL role uses the `.featured-experience` component.
- Other roles use the smaller cards inside `.experience-list`.

## Print or export

Use `Ctrl+P` or the browser print command. The print stylesheet switches to a clean, light A4 layout and removes navigation and floating controls.
