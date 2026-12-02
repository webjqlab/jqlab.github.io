# JQLAB — multipage website

English-language static site for the Joint Quantum Computing Laboratory (CNR-ICAR and University of Calabria, Department of Physics). No frameworks, build step, external fonts or database required.

## Preview and publish

1. Extract the ZIP and open `index.html` in a browser. All pages and publication filters work locally; external links require Internet access.
2. Back up the current repository. Copy all extracted files (including `.nojekyll` and the `assets` folder) into its root, replacing the older `index.html` and `styles.css`.
3. Push to the GitHub Pages publishing branch. In Settings → Pages, use **Deploy from a branch**, select the correct branch and `/(root)`.
4. Open the published site and check the links. Relative paths also support project sites and custom domains.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Page structure

- `index.html` — overview, mission, founding institutions, research directions, highlight, contact
- `research.html` — four research directions, shared infrastructure and training
- `publications.html` — selected joint papers with search and year/topic filters
- `people.html` — all 12 members on one page, grouped by institution
- `projects.html` — previous QuAI collaboration, selected published outcomes, future space for public resources
- `contact.html` — collaboration, training, technology transfer and coordinator emails
- `styles.css` and `site.js` — shared style and publication filters

## Add an article

In `publications.html`, duplicate a `publication-entry` article inside `publication-list`. Change `data-year`, `data-topics` (separate multiple topics with ` | `), and the title, authors, journal, description, tags and links. The year/topic filters populate automatically. Sort the entries from newest to oldest manually. To feature the article on the homepage, update the corresponding highlight in `index.html`.

Prefer DOI, arXiv and institutional repository links. If a PDF can legally be redistributed, create `papers/` and add a link such as `<a href="papers/paper-name.pdf">PDF</a>`. Do not upload publisher PDFs without checking the applicable licence. No PDFs are included in this edition.

## Update the team

Edit the member blocks in `people.html`. The Google Scholar links are name-based publication searches, **not verified personal profiles**. Replace each search URL and its label with the confirmed personal profile link (`https://scholar.google.com/citations?user=…`) once provided by the researcher. ORCID or institutional profile links can be added alongside them. Initials are used instead of unverified photographs.

## Editorial checks before publishing

- Confirm the official status, spelling and branding of JQLAB with the founding institutions, including authorisation to use the logo artwork. The design reuses the supplied assets.
- Confirm the team roster and coordinator email addresses. These were retained from the original site and convention, not independently verified.
- The three papers and their DOI/manuscript links come from the original site. The list is selective and distinguishes earlier joint work from outputs formally attributed to the laboratory. Verify full author lists and any additional links before publication.
- QuAI is described as previous collaboration, not as a newly funded active project. Do not invent dates, budgets, datasets or funding information.
- The Lorenz image is a numerical illustration, not a figure reproduced from the paper. Additional diagrams on Projects & Results are conceptual, not experimental data.
- The convention itself is not included in the public site archive. Add official public institutional documents only when approved.
