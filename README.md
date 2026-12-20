# Sara Whittier | Portfolio

Extract the entire ZIP and open index.html in your browser. Keep the assets folder beside the HTML pages. There is no build step.

## Add your introduction

Open about.html and search for `id="introduction"`. Replace `<!-- Write your introduction here -->` with your paragraph, leaving the opening and closing p tags in place. The empty paragraph stays invisible until you add words.

## Editing the navigation and layout

- Each page contains the same navigation. Put aria-current="page" on the active tab only. Research pages use aria-current="location" for their parent tab.
- At wider sizes, the links fit on a single line. On smaller laptops the brand has its own row. On tablets and phones, open Menu.
- Keep each heading and all its paragraphs inside the same story-text div. For a two-column row, use two such divs. The columns will stack on small screens.
- To attach another project to a course, copy a link with class="text-link course-project" and paste it inside the relevant details block after the course description.
- The Okefenokee page includes the R excerpt. Its download is assets/work/fire-frequency.R and expects the analysis table GAMM_AR_data with site_id and fire_id.

## Course and work photos

- Open coursework.html and search for the course name. The photos are inside the matching details element. Each photo has a link (href) and an image (src). Change both to your new file and update the alt description and caption. Keep the file extension and capitalization the same as the file you add.
- Use coursework.html#scuba to link directly to the open diving gallery. The first two links in dive-grid are the large previews. When adding photos, update the count in the heading too.
- Related examples in GIS, Earth Materials, Analytical Chemistry, Ecology and Wetland Plant Taxonomy come from project and nature photos. Replace these with class-specific photos whenever you like.
- In experience.html, look for role-photos to change a job’s images. Flyer examples are in flyer-grid. Each links to a PDF and shows a small JPG preview. New files are in assets/portfolio.
- In soil.html and coral.html, keep the Methods paragraphs together in story-text. Add each related photo to the neighboring lab-grid. This keeps a tall image from opening a gap between paragraphs.

## A first edit

1. Open soil.html in a text editor and find `class="skill-focus"`.
2. Edit only the words between the following `<p>` and `</p>` tags.
3. Save and refresh your browser. The green panel should show the new text.
4. To change the short excerpt too, search projects.html for `href="soil.html"` and update the words after `</b>` in that card.

## Files to edit

| Page | Files |
| --- | --- |
| Home and featured cards | index.html |
| Project groups and short skill excerpts | projects.html |
| Geology | cabretta.html, coral.html, soil.html |
| Ecology | okefenokee.html, shrimp.html, wetlands.html |
| Communication | satilla.html, talks.html |
| Work History and Field Work | experience.html, fieldwork.html |
| Gallery, About Me and Course Work | gallery.html, about.html, coursework.html |

Look for `.skill-focus` in style.css to change skill colors and spacing across all projects. The smaller author note uses `.author-note`. Each project card links to a separate HTML page. To move a card, cut the entire card from its opening link through its closing `</a>`, paste it inside another group's grid, and match its data-tags value and category to the new group. Also update the small discipline heading on the project page.

## Working with project pages

Each project starts with skills and a short section headed “Why it matters”. The text in a story-row stays beside its associated figures on desktop and above them on small screens. A link labeled photo opens a viewer. Select the enlarged image to open the original file. In the Okefenokee figures, src points to a smaller preview and href opens the full-resolution PNG.

- Edit both stages of the wetland project in wetlands.html. The previous water-quality.html address forwards to the first half of the semester. Each stage has five graphs. The two poster links appear together at the bottom.
- For the Trial by Fire and Water slideshow, open talks.html and search for data-deck. Duplicate one figure with the class slide to add a photo. Update the image, link, alt text and caption. The slide count updates automatically.
- To change the seminar flyer, replace the PDF and its preview in assets/work. The original research posters also live there. Their links sit in the sources section of each project.
- Graphs and photos are separate files. Keep extensions and capitalization exactly as written.

## Adding images and products

- For a row of images, open soil.html or satilla.html. Inside an inset or tiles section, copy a whole link starting with `<a class="photo"` through its closing `</a>`. Put your file in assets/work, change both href and src to match it, and type your caption. The arrows in the viewer cycle through the images in that row.
- To add a brochure, copy one whole link under Brochures in satilla.html. Point href to the PDF and src to a preview image. Change the visible caption. Each brochure already includes both sides in the PDF.
- To add an optional sample carousel to any project, put the images in assets and open media.js. Find the matching project and remove the two slashes before each line you want. Update the file names and captions. Copy more lines as needed. Empty lists stay out of sight.
- The fire page has a separate list near the end of fieldwork.html. Find fieldPhotos and follow the same steps for trail, prescribed fire and western assignments.
- File names and capital letters must match. Use forward slashes in paths.

## GitHub Pages

Back up your current site, especially any photos and résumé updates. Compare your files with this version before merging. Put the extracted site files in the publishing folder, keeping index.html at its top level. Uploading the ZIP alone will not display the site. If you merge into an existing project, older files such as ocean.html can remain accessible by direct URL until you remove them. Preview the pages, résumé and linked documents before publishing.
