# Julone Chandra Kermaker — portfolio

Static HTML/CSS/JS website. No dependencies, backend, build command or secrets.

## Local preview

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://localhost:8080/ from the project directory.

## Update existing GitHub Pages repository

Clone the existing repository if necessary. Copy the extracted project files (including `.nojekyll` and `assets/`) into the repository root. Do not replace the `.git` directory. Review the public CV and photograph before publishing. The CV contains public-facing contact details including a phone number; remove it from the PDF if you do not want to publish it.

```sh
git status
git add index.html style.css script.js assets README.md .nojekyll
git commit -m "Refresh professional portfolio and resume"
git push origin main
```

GitHub Settings → Pages → Deploy from a branch → main → / (root).
Check Actions for successful Pages deployment. Expected URL: https://julkar100.github.io/julkar-portfolio/

All local asset paths are relative, so the site works at the project subpath. No GitHub Actions workflow is required for the existing branch-based setup.

## Content

Career history and credentials follow the latest reference-style CV. Organizational ISO 27001 achievement and ongoing ISO 42001 work are distinct from individual certifications. The tools list includes previously supplied professional tools. No internal endpoints or credentials are included. Contact uses mailto, not a server-side form. Update assets/resume.pdf when your resume changes.
