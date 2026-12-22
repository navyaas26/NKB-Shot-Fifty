# NKB Shot Fifty CMS

Open `/admin` to edit Home, Spaces, Services, FAQs, Shot Here, Studio Love, contact details, and Studio Policy. Each section has its own Save button. The dashboard supports uploading JPEG, PNG, and WebP images up to 4 MB.

## Local use

Run `npm run admin:password` and open the `password.txt` file printed by the command. Use that password at [localhost:5173/admin](http://localhost:5173/admin) with `npm run dev` running. Running the password command again rotates the local credentials and ends existing sessions.

Local saves update `content/` and local uploads are stored under `public/figma/`. Review those changes before committing. Keep existing FAQ IDs when editing questions so bookmarked answers still open correctly.

## Vercel production

Set these environment variables in the Production environment of the NKB Vercel project, then redeploy.

- `NKB_ADMIN_PASSWORD_HASH` and `NKB_ADMIN_SESSION_KEY` use the `passwordHash` and `sessionKey` in the local `credentials.json` next to `password.txt`. Generate a fresh credential pair for production if you want a different admin password.
- `NKB_CMS_GITHUB_TOKEN` uses a fine-grained GitHub token scoped to `navyaas26/NKB-Shot-Fifty` with **Contents: Read and write**. Use the account connected to the Vercel project so its commits can trigger builds.

Keep these values in Vercel environment variables. The generated password and credentials live in the system temp folder outside the repository. Production saves commit to GitHub `main`. Content appears on the public site after Vercel finishes building that commit.

[Vercel environment variables](https://vercel.com/docs/environment-variables) · [GitHub repository content permissions](https://docs.github.com/en/rest/repos/contents#create-or-update-file-contents)

## Search visibility

Each build renders the public pages to HTML and generates `robots.txt` and `sitemap.xml`. Set `VITE_SITE_URL` in Vercel when switching to a custom domain so canonical links and the sitemap use that domain. The current default is `https://nkb-shot-fifty.vercel.app`.

Shot Here and Studio Love are kept out of the sitemap and marked `noindex` while their sample content notices are enabled. After replacing the sample entries, turn off the notices to include those pages in the next build’s sitemap.
