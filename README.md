# Update your existing GitHub Pages site — Version 3

For https://mylodadzie.github.io/media-and-society/ : upload the five files in this update ZIP directly to the repository root, replacing the same names. Do not delete or re-upload the twelve existing JPEG files. No new repository or Pages setup is needed. Commit directly to main. Once the Pages deployment succeeds, refresh the same website link.

To change the logo, edit `content.js`: change `logoStyle: "connections"` to `"monogram"` or `"signal"`. The three vector logos are included in `site.js`; no separate assets are needed.

Images are now referenced by their bare filenames, e.g. `hero.jpg`. Upload new project photographs at the repository root and use their exact filenames. All course text, semester data and projects remain editable in `content.js`. This update uses the initial Version 2 content; back up any manual edits you made after uploading it before replacing files.

---

# Media, Technology & Society — Course portfolio | Version 3

A static website ready for GitHub Pages. No installation, build tools, or paid hosting needed. All student collections start empty. The course description, objectives, topics, and instructor profile are draft copy and may be edited before publishing.

## Preview
Open `index.html` in a web browser after extracting the ZIP. Keep `style.css`, `content.js`, `site.js`, and the existing JPEG files in the repository root in the same folder. Navigation works offline; external videos will require internet access.

## Publish with GitHub Pages
1. Sign in at https://github.com and create a new **Public** repository named `media-and-society` (or another name of your choice). Initializing it with a README is fine.
2. In the repository, click **Add file → Upload files**. Upload `index.html`, `style.css`, `content.js`, `site.js`, and the JPEG files from the extracted folder (drag the folder into GitHub’s upload area). They must be in the repository root, not inside another folder. Optionally upload this README.md (replace the default README if desired). Commit the changes to `main`.
3. Open the repository **Settings → Pages**. Under Build and deployment, set Source to **Deploy from a branch**, choose `main` and `/(root)`, then Save.
4. When the Pages deployment is successful, return to Settings → Pages and click **Visit site**. The URL will usually be `https://YOUR-USERNAME.github.io/media-and-society/`.
5. Share the live URL with students.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Edit text and add photos
All ordinary content lives in `content.js`. On GitHub, open that file and click the pencil (Edit this file). Change text between quotation marks. Keep commas, brackets, and quotation marks in place. Commit changes. GitHub Pages will redeploy. You can also edit the file locally in a plain-text editor and upload the revised file.

For an image, upload a JPG, PNG or WebP to the existing JPEG files in the repository root with a simple filename, e.g. `class-photo.jpg`. Set `homeImage: "class-photo.jpg"` and set `homeImageAlt` to an accurate description. The same approach works for `course.image`, `objectivesImage`, `professor.photo`, topic and semester `image` fields, and project images. Update the corresponding alt text as well. Avoid uploading large videos directly; use an approved hosting service and embed the video.

## Add a student project
First obtain the appropriate permission to publicly share students' work, names, images, and videos, and confirm all third-party content is cleared for publication. Do not upload grades, private information, or unapproved work. This is a public website and GitHub retains commit history.

Inside `content.js`, replace the commented example in the `projects` array with a real, approved entry, or use this structure. Separate multiple entries with commas. Each `id` must be unique, and `semester` must match a semester ID exactly.

```js
projects: [
  {
    id: "project-one",
    semester: "fall-2026",
    title: "Approved project title",
    authors: "Approved display name(s)",
    type: "Video essay",
    topic: "Digital media",
    summary: "A short description.",
    image: "project-one.jpg",
    imageAlt: "Accurate description of cover image",
    overview: ["A longer project description."],
    reflection: "An optional approved student reflection.",
    video: "https://www.youtube-nocookie.com/embed/VIDEO_ID",
    link: "",
    linkLabel: "View project",
    gallery: []
  }
]
```

Use empty strings or arrays for optional fields. Video must be a YouTube or Vimeo **embed** URL, not a regular watch URL. For documents, upload a cleared PDF and use its filename in `link`. The website automatically adds projects to the correct semester gallery and creates individual project pages. Project URLs use `#project/project-one`.

## Add a semester
Add another object to the `semesters` array, e.g. `{id:"spring-2028", title:"Spring 2028", year:"2028", status:"Future collection", description:"This gallery is reserved for the Spring 2028 cohort."}`. Separate objects with commas. The navigation and homepage automatically update.

## Files
- `index.html` — website shell and navigation
- `content.js` — editable text, semesters, photos and projects
- `style.css` — visual design
- `site.js` — navigation, galleries and project rendering

This is an independent course portfolio, not a university-managed LMS or official university website. Confirm institutional publishing requirements before using university branding or student materials. The professor name/photo and official syllabus details were not supplied and are left generic or editable.

## Version 3 visual assets
All 12 included JPEGs in `` are AI-generated illustrative images, cropped from an editorial contact sheet. They are packaged locally and require no external image service. They are not actual student work, photographs of your class, or photographs of Northwestern State University. The site footer discloses this. Replace with your own cleared photographs over time, and adjust the footer disclosure when all illustrative imagery is removed. The instructor photograph is intentionally left empty.

## Updating an already published Version 1
Upload all four replacement source files and the JPEG files to the same repository root; commit the changes. You do not need to create a new repository. If you have already customized Version 1, copy your changes into Version 3's `content.js` before uploading.
