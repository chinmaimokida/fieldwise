# Fieldwise
An interactive BSc Agriculture career roadmap for India by Chinmai Mokida.

## Local review
Open index.html directly in a browser. The guides and illustrations work locally. External citations need an internet connection. Progress and bookmarks use browser storage where available.

## GitHub Pages
1. Extract the archive. Upload its contents to the root of your GitHub repository on the main branch. Keep index.html at the top level.
2. In repository Settings → Pages choose Deploy from a branch, then main and / (root). Save.
3. Open the published address shown by GitHub. Check the roadmap and a full guide.

No build, dependencies, API keys or server required. All site links use relative paths.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Maintenance
The illustrated choices and group memberships live in journey.js. Numeric IDs reference the order of the data array in index.html. Keep that order stable. Update the corresponding individual HTML guides and structured data when editing a profile. Review exam eligibility, recruitment examples and pay before each intake.

## Optional search preparation
Run `python3 prepare-seo.py https://example.org/repository/` with your actual GitHub Pages or custom domain URL before uploading. It adds canonical and social preview tags and creates sitemap.xml. Upload the updated files and submit the live sitemap in Google Search Console. Run it again after changing domains. The site works without Python.

## Data notes
The lower edge of a range controls pay sorting. Public scales can span years of increments. Private listings are examples, including annualised contracts. No range means a comparable pair of figures wasn't available. Workday scenarios illustrate broad occupations and are not interviews. The role-specific eligibility and next steps are in the individual guides.

## Prepared address
This copy already includes social metadata and sitemap.xml for https://chinmaimokida.github.io/fieldwise/ . Use a repository named fieldwise. Upload all files at the repository root, including share.jpg. The Share folder is a separate social kit and does not need to be published. Set a different URL with prepare-seo.py if needed.
Use ?degree=bsc or ?degree=msc to preselect a degree. These views assume an agriculture background and include career development paths that may require training or experience.

## Companion tools
Use the top bar for the personal matcher, tools, progress and regional introductions. Install from a published HTTPS site. Browser-local data does not sync across devices or across file and HTTPS origins. Sensitive resume fields stay in the open tab. The planner and examples are editorial. They are not placement predictions.

The static site works without the Community service. See the separate Community package to enable moderated questions. Never put credentials in config.js.

The exam calendar is a sourced snapshot in exams-plus.js. Update its events array from official notifications as dates change. The update schedule for news is separate. Commit the hidden .github/workflows/briefing.yml with the rest of the repository (use Git if your upload skips hidden folders). Enable scheduled Actions and allow repository writes to run the PIB headline updater. It retains a dated last successful set if PIB has no matching items. On the planned Pages host the site reads the public main-branch briefing.json, so a feed update does not depend on another Pages deployment. Adjust the URL in updates.js if you rename the repository. Official PIB links and notes also work without the scheduled job.

For deployment, publish this folder's CONTENTS at the repository root. The social images remain in the separate sharing kit. When changing the offline shell, update the cache version in sw.js.

## Coverage
The matcher questions support English, Hindi and Telugu. Tamil and Marathi offer introductory navigation. Reports, exam resources and most descriptions are in English. The state grid is a schematic of 36 regions, not a geographic boundary map. The exam planner includes six calendar events, eight comparison syllabi, three historical cutoff examples, two UPSC Agriculture papers per year for 2020–25, and links to further archives. The college comparator has four profiles and the international explorer covers three countries. The 38-question bank is designed for short practice rather than full official mock papers. The research and interview links lead to external sources.

Local checks: open index.html, choose Build my future or All tools. Resume printing and the downloadable card use browser features. To test the installed version use the public HTTPS address. Refresh once following installation before testing offline. Updates to saved progress are local and need the same browser and site address.
