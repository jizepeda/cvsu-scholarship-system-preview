# CvSU Bacoor Scholarship Portal — Preview

This public GitHub Pages site is an interactive visual demo of the scholarship portal. All sample names and records are fictional. Login, applications, and coordinator decisions are simulated in the browser; this preview does not use PHP, a database, or real student accounts.

## Open the preview

After the **Publish demo preview** GitHub Actions workflow completes, open:

<https://jizepeda.github.io/cvsu-scholarship-system-preview/>

Choose either the student or coordinator demo role. You can navigate the portal, filter scholarships, submit a simulated application, and approve or reject sample applications. Changes last only for the current browser session.

## Deployment

The workflow in `.github/workflows/pages.yml` publishes this repository to GitHub Pages whenever changes are pushed to `main`. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source if Pages is not enabled yet.

The PHP/MySQL application remains in the separate private `cvsu-bacoor-scholarship-system-v3` repository and is not included in this public preview repository.
