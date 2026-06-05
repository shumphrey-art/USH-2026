# Regents Ready Practice Lab

Static classroom web app for U.S. History Regents practice.

## Option 1: Deploy on Vercel

This is the quickest hosted-link option.

1. Create or sign in to a Vercel account.
2. Create a new project.
3. Upload or import this `regents-practice-app` folder.
4. Leave framework/build settings as the static defaults:
   - Framework preset: Other
   - Build command: leave blank
   - Output directory: leave blank or `.`
5. Deploy.
6. Share the production URL with students.

The included `vercel.json` sets clean URLs and asset caching.

## Option 2: Deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload every file and folder in this `regents-practice-app` folder to the repository root.
3. Make sure the default branch is named `main`.
4. In GitHub, go to Settings -> Pages.
5. Under Build and deployment, choose GitHub Actions.
6. Push or re-upload the files if needed. The included workflow deploys the site.
7. After the workflow finishes, GitHub will show a Pages URL you can share with students.

The included `.nojekyll` file keeps GitHub Pages from filtering static files.

## Local Preview

From this folder, run:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Important

Students should use a hosted `https://` link when possible. A `file://` link only works on the computer where the folder lives.
