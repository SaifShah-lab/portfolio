// YOUR PROJECTS
// Each project here appears on the home page and in all-projects.html.
// To add one: copy the example below, paste it between the [ and ], remove the // marks, and change the words.
//
//  {
//    section: "graphic",              // graphic, ai, development or ux
//    title: "My project name",
//    text: "What it is, what you did, and what you learned.",
//    image: "images/my-project.jpg",  // upload the picture to the images folder first
//    link: "https://example.com",     // optional: delete this line if there is no link
//    video: "images/my-project.mp4",  // optional: a short demo video
//    brand: "images/my-brand.jpg",    // optional: a picture of the logo and colours
//    background: "#10131c"            // optional: colour behind it on the home page
//  },

// Your photo between your names on the home page.
// Leave it empty to show your logo. For a photo, write its place, such as "images/saif-portrait.jpg".
window.MY_PHOTO = "";

window.MY_PROJECTS = [
  {
    section: "development",
    title: "Solar Explorer",
    text: "A 3D solar system in the browser. Choose a planet, fly to it, read its facts, find your weight there and save it to an account. Planet surfaces are painted by code, with no image files. Built with React, Three.js, Express and SQLite, with AI assistance.",
    image: "images/solar-cover.jpg",
    video: "images/solar-demo.mp4",
    brand: "images/solar-brand.jpg",
    link: "https://github.com/SaifShah-lab/solar-explorer",
    background: "#05060a"
  },
  {
    section: "development",
    title: "Pharmacy Distribution",
    text: "A medicine warehouse where the 3D view shows the database. Each rack is one medicine and each box is ten packs, so sending an order empties the shelf and low stock turns the sign red. A university project built with React, Three.js, Express and SQLite, with AI assistance.",
    image: "images/pharmacy-cover.jpg",
    video: "images/pharmacy-demo.mp4",
    brand: "images/pharmacy-brand.jpg",
    link: "https://github.com/SaifShah-lab/pharmacy-distribution",
    background: "#d3dedf"
  }
];
