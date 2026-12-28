/* ============================================================
   PROJECT GALLERY - the list of project windows on the main page.

   Each line below is one window, shown in this order.

     To reorder:  move a line up or down.
     To remove:   delete a line.
     To add:      copy a line and change its values.

   page   the project's slug: the part after #/ in its link.
          Must match a name in the PROJECTS list in index.html.
   title  text in the window's title bar. Keep it to about 30 letters;
          anything too long for the bar ends in "...".
   photo  a file in the photos folder. Capital letters matter on the
          live site: PcbV4.PNG and pcbv4.png are different files.
   about  longer description: the hover tooltip, also read aloud by
          screen readers.

   Sizes, spacing and colours are in gallery.css.
   ============================================================ */

const GALLERY = [
  { page: 'ipad-stand',       title: 'SOLIDWORKS Simulation',           photo: 'photo_ipad1.png',     about: 'iPad Stand Redesign (FEA with SOLIDWORKS)' },
  { page: 'chair',            title: 'Chair Project',                   photo: 'photo_chair1.jpg',    about: 'Cardboard Chair Project' },
  { page: 'mechatronics',     title: 'Mechatronics Storage',            photo: 'photo_box1.jpg',      about: 'Mechatronics Storage Project' },
  { page: 'pinpunch',         title: 'Pinpunch (Lathe Project)',        photo: 'photo_pinpunch2.jpg', about: 'Pinpunch (Lathe Project)' },
  { page: 'caliper',          title: 'Mill Project',                    photo: 'photo_caliper1.jpg',  about: 'Caliper Attachment (Mill Project)' },
  { page: 'hanger',           title: 'Folding Hanger Project',          photo: 'photo_hanger1.png',   about: 'Folding Hanger Project' },
  { page: 'saw',              title: 'Saw Handle Project',              photo: 'photo_saw1.jpg',      about: 'Saw Handle Redesign (Ergonomics)' },
  { page: 'action-camera',    title: 'Action Camera',                   photo: 'PcbV4.PNG',           about: 'Action Camera Project' },
  { page: 'cnc',              title: 'CNC Project',                     photo: 'cnc_1.PNG',           about: 'CNC SOP and Inspection Report' },
  { page: 'lamp',             title: 'Lamp Project',                    photo: 'SpriteLite.png',      about: 'Lamp Project (SpriteLite)' },
  { page: 'ios-remote',       title: 'Windows iOS Mirroring & Control', photo: 'placeholder.svg',     about: 'Windows iOS Mirroring & Control' },
  { page: 'peltier-stack',    title: 'Peltier Plate Stack',             photo: 'placeholder.svg',     about: 'Peltier Plate Stack' },
  { page: 'walkman',          title: 'Sony Walkman Simulator',          photo: 'placeholder.svg',     about: 'Sony Walkman Simulator' }
];


/* ===== Builds the windows. No need to edit below for normal changes. =====

   The HTML in here is the template every project window is made from. */

document.getElementById('projectList').innerHTML = GALLERY.map(project => `
  <a class="window project-card" href="#/${project.page}" title="${project.about}">
    <div class="title-bar">
      <span class="card-box" aria-hidden="true"></span>
      <h2 class="title">${project.title}</h2>
      <span class="card-box card-zoom" aria-hidden="true"></span>
      <span class="card-arrow" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14">
          <path d="M6 3 L11 8 L6 13" fill="none" stroke="currentColor"
                stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>
    <div class="card-photo">
      <img src="photos/${project.photo}" alt="${project.about}">
    </div>
  </a>
`).join('');
