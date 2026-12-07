# Abrha Kesetebrhan: Personal Portfolio

A single-page portfolio built with plain HTML, CSS, and JavaScript (no frameworks, no build step). It presents my background, four projects, skills, experience, resume, and contact information, and is designed to be published with GitHub Pages.

## What is already in place

- GitHub, LinkedIn, and email links.
- `assets/resume.pdf` (a one-page resume with no phone number).
- `assets/reports/smart-home-privacy-final-report.pdf` (the final research report).
- The six Smart Home research figures in `assets/images/`.
- A live-dashboard link and GitHub repository link on the NHIS project (https://abrha-black-womens-health-dashboard.netlify.app/), and a GitHub repository link on the Smart Home project.

Links and screenshots that were not available were left out rather than faked: the Wordle project has no repository, demo, or screenshot (add one later if you get a public link), and the NHIS project uses the live dashboard instead of a screenshot.

## Before you publish

1. Open `assets/resume.pdf` and confirm it is the version you want public (no phone number).
2. Confirm the May 2027 graduation date and that you can discuss every listed skill and job. The skills and experience on the site follow a combination of two earlier resumes, so they may list more than your newest one-page resume does.
3. After publishing, click every link once.

## Optional additions

- **Link preview image:** add `assets/images/og-image.png` (1200 x 630) and put this in the `<head>` of `index.html`, using your published URL:
  `<meta property="og:image" content="https://abrhak1.github.io/personal-portfolio/assets/images/og-image.png">`
- **Add a project link** (repository, demo, video) by putting a button inside that project's `<div class="project-actions">`, and in its dialog if you want:
  ```html
  <a class="btn btn-secondary btn-sm" href="https://github.com/abrhak1/YOUR-REPO" target="_blank" rel="noopener noreferrer">GitHub repository</a>
  ```
- **Add a screenshot to a project:** copy the `<button class="project-media">` block from the Smart Home card into the NHIS or Wordle card, remove `no-media` from the article's class, and save the image in `assets/images/`.

Only publish screenshots and design information for course projects. Do not add course solution code unless the instructor allows it.

## Project structure

```text
personal-portfolio/
├── index.html        all content and markup
├── css/style.css     design tokens (CSS variables) and styles
├── js/script.js      mobile menu, active nav state, project dialogs, image lightbox
├── assets/           favicon, resume, report, images
└── README.md
```

## Run locally

Open `index.html` in a browser, or serve the folder (recommended, so paths behave as they will online):

```bash
cd personal-portfolio
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing the site

- **Colors and spacing:** change the variables at the top of `css/style.css`.
- **Project text:** each project has a card in the `#projects` section and a matching `<dialog>` near the bottom of `index.html`. Edit both.
- **Screenshots:** replace the file in `assets/images/` with one of the same name.
- **Resume:** replace `assets/resume.pdf` with your new PDF, keeping the filename.
- **Skills and experience:** edit the `#skills` and `#experience` sections.
- **Add a project:** copy an existing `<article class="project-card">` and its `<dialog>`, give them new ids, and point the "View details" button's `data-open` at the new dialog id.

## Deploy with GitHub Pages

1. **Create a public repository.** On github.com click **New**, name it (for example `personal-portfolio`, or `YOUR-USERNAME.github.io` for a root URL), choose **Public**, and create it.
2. **Upload the files.** Either use **Add file > Upload files** and drag in the contents of this folder (so `index.html` is at the top level of the repo), or push with git:
   ```bash
   cd personal-portfolio
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/personal-portfolio.git
   git push -u origin main
   ```
3. **Turn on Pages.** In the repo go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, and save.
4. **Open the site.** After a minute or two, the URL appears at the top of the Pages settings: `https://YOUR-USERNAME.github.io/personal-portfolio/`.
5. **Check public access.** Open the URL in a private/incognito window (or on your phone) while logged out of GitHub. It should load without any sign-in.
6. **Update later.** Edit files, commit, and push (or upload changed files in the web interface). Pages redeploys automatically within a couple of minutes.
7. **Link preview image.** After publishing, change the `og:image` value in `index.html` to the full URL, such as `https://YOUR-USERNAME.github.io/personal-portfolio/assets/images/og-image.png`.

All paths in the site are relative, so it works under a repository URL.

## Before you submit

Click every link (GitHub, LinkedIn, each repository, demo, video, report, resume, email), test the menu on your phone, and read each page for spelling and grammar. Confirm that the repositories you link to are public and contain no restricted course solution code.
