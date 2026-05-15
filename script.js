const templates = [
  {
    presenter: "Dominion House Digital Presents",
    name: "NOIR WAVE",
    initials: "NW",
    tagline: "A futuristic single-drop page for artists ready to turn attention into streams.",

    mainButtonText: "Stream Now",
    mainButtonLink: "https://soundcloud.com/",

    secondButtonText: "Book Artist",
    secondButtonLink: "mailto:booking@example.com",

    thirdButtonText: "Follow",
    thirdButtonLink: "https://instagram.com/",

    projectType: "Artist Single Drop",
    projectGoal: "Streams + Bookings",
    projectDelivery: "Motion Loop + Link Page"
  },

  {
    presenter: "Dominion House Digital Presents",
    name: "LUXE SEASON",
    initials: "LS",
    tagline: "A clean streetwear drop page built for preorder hype, product storytelling, and social traffic.",

    mainButtonText: "Shop Drop",
    mainButtonLink: "#",

    secondButtonText: "View Lookbook",
    secondButtonLink: "#",

    thirdButtonText: "Follow Brand",
    thirdButtonLink: "https://instagram.com/",

    projectType: "Clothing Brand Drop",
    projectGoal: "Preorders + Brand Awareness",
    projectDelivery: "Motion Loop + Product Page"
  },

  {
    presenter: "Dominion House Digital Presents",
    name: "BOOKED BY DESIGN",
    initials: "BD",
    tagline: "A modern booking page for barbers, beauty pros, photographers, and service-based entrepreneurs.",

    mainButtonText: "Book Now",
    mainButtonLink: "#",

    secondButtonText: "View Work",
    secondButtonLink: "#",

    thirdButtonText: "Contact",
    thirdButtonLink: "mailto:contact@example.com",

    projectType: "Business Booking Page",
    projectGoal: "Appointments + Leads",
    projectDelivery: "Motion Loop + Booking Hub"
  },

  {
    presenter: "Dominion House Digital Presents",
    name: "AFTER HOURS",
    initials: "AH",
    tagline: "A bold event promo page for pop-ups, showcases, listening parties, and community experiences.",

    mainButtonText: "Get Tickets",
    mainButtonLink: "#",

    secondButtonText: "View Lineup",
    secondButtonLink: "#",

    thirdButtonText: "Share Event",
    thirdButtonLink: "#",

    projectType: "Event / Pop-Up Promo",
    projectGoal: "Ticket Sales + Attendance",
    projectDelivery: "Motion Loop + Event Page"
  }
];

let selectedTemplate = 0;

function loadTemplate(index) {
  const client = templates[index];

  document.getElementById("brand-presenter").textContent = client.presenter;
  document.getElementById("client-name").textContent = client.name;
  document.getElementById("client-initials").textContent = client.initials;
  document.getElementById("client-tagline").textContent = client.tagline;

  document.getElementById("main-link").textContent = client.mainButtonText;
  document.getElementById("main-link").href = client.mainButtonLink;

  document.getElementById("second-link").textContent = client.secondButtonText;
  document.getElementById("second-link").href = client.secondButtonLink;

  document.getElementById("third-link").textContent = client.thirdButtonText;
  document.getElementById("third-link").href = client.thirdButtonLink;

  document.getElementById("project-type").textContent = client.projectType;
  document.getElementById("project-goal").textContent = client.projectGoal;
  document.getElementById("project-delivery").textContent = client.projectDelivery;

  const buttons = document.querySelectorAll(".template-btn");

  buttons.forEach((button) => {
    button.classList.remove("active");
  });

  document
    .querySelector(`[data-template="${index}"]`)
    .classList.add("active");

  console.log("Loaded template:", client.projectType);
}

const templateButtons = document.querySelectorAll(".template-btn");

templateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedTemplate = Number(button.dataset.template);
    loadTemplate(selectedTemplate);
  });
});

loadTemplate(selectedTemplate);