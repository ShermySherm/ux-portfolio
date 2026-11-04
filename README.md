# UX Portfolio (React + Vite)

## Run it on your computer
    npm install
    npm run dev        # opens a local preview with live reload
    npm run build      # makes the production site in dist/

## Add or change content
Almost everything is in `src/data.js`:
- `intro`      your name and the paragraph at the top
- `projects`   one entry per project (row in the table + a case study page)
- `sections`   the default case study template shared by every project
- `about`      the About page (details, bio, toggles, skills, experience)

### Give one project its own case study
Add a `sections` array to that project (same shape as the default one):

    { id: 'gfm', title: 'GFM Sourcing', ..., sections: [
      { id: 'overview', title: 'Overview', bullets: ['Real summary here'] },
      { id: 'design', title: 'Design', subs: [
        { id: 'wireframes', title: 'Wireframes', text: 'What changed and why.',
          image: { src: 'images/your-image.png', alt: 'Wireframes for the check-in flow' } },
      ] },
    ] }

### Add images
1. Put image files in `public/images/`.
2. Reference them as `{ src: 'images/your-file.png', alt: 'description' }`.
   (A plain string like `'Add wireframes'` shows a dashed placeholder instead.)

### Add a fifth project
Copy a project entry in `projects`, give it a new unique `id`. The table and the Previous/Next links update automatically.

### Email address
Set it in `src/components/CopyEmail.jsx` (the `PARTS` array). It is joined only when a visitor clicks "Copy email".

## Deploy to GitHub Pages
1. Create a repo on github.com and push this folder to the `main` branch.
2. Repo **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. Every push to `main` builds and publishes automatically (`.github/workflows/deploy.yml`).
4. Your site appears at `https://USERNAME.github.io/REPO-NAME/` (or `https://USERNAME.github.io/` if the repo is named `USERNAME.github.io`).
The site uses URL hashes (#about, #gfm), so no extra routing setup is needed.
