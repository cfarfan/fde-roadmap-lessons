/* The site and its courses. Each course is a folder under courses/ (see CONTENT.md, "Adding a course").
 * Open a course with index.html?course=<id>; without ?course the first one opens. */
window.FR_SITE = {
  name: 'cfarfan.github.io',  // umbrella name, shown in the header, sidebar and tab title
  mark: 'CF',                 // two letters for the round logo
  courses: [
    { id: 'fde', name: 'Forward Deployed Engineer' },
  ],
};
