/* =====================================================================
   RETCO-VII — SITE CONFIGURATION
   ---------------------------------------------------------------------
   Edit ONLY this file to update the website content.
   Anything marked TODO is a placeholder — replace before going live.
   Lists (speakers, committees, dates…) can be extended or shortened
   freely; the page builds itself from whatever is here.
   ===================================================================== */

const CONFIG = {

  /* ---------- Basic info ---------- */
  shortName: "REcent Trends in the study of Compact Objects: \nTheory and Observation",
  year: "(RETCO-VII 2027)",
  edition: "7th National Conference on",
  dates: "10 – 12 June 2027",          // shown in the hero
  venue: "Indian Institute of Technology Hyderabad",
  venueShort: "Department of Physics \nIndian Institute of Technology Hyderabad",
  organiser: "TODO: Department of Physics, IIT Hyderabad",

  /* Links for the big buttons. Leave "" to hide a button. */
  registrationLink: "",   // TODO: Google Form / Indico link
  abstractLink: "",       // TODO: abstract submission link
  brochureLink: "",       // TODO: e.g. "assets/RETCO-VII-brochure.pdf"

  /* ---------- Logos (put files in assets/img/) ---------- */
  logos: [
    { src: "assets/img/iith-logo.png", alt: "IIT Hyderabad" },
    // { src: "assets/img/sponsor.png",   alt: "Sponsor name" },
  ],

  /* ---------- Announcement bar (leave "" to hide) ---------- */
  announcement: "First announcement — registration opens soon. Watch this space!",

  /* ---------- About ---------- */
  about: [
    "The seventh biennial conference RETCO-VII will take place at the Indian Institute of Technology Hyderabad during 10 - 12 June 2027.",
    "Earlier meetings of this series were held at IIT, Guwahati (RETCO-I, 2013), ARIES, Nainital (RETCO-II, 2015), IIST, Trivandrum (RETCO-III, 2017), IUCAA, Pune (RETCO-IV, 2019), Kodaikanal Solar Observatory (IIA), Kodaikanal (RETCO-V, 2023), and IIT, Indore (RETCO-VI, 2025).",
    "The aim of the conference is to bring together a group of researchers from all over India to discuss theoretical and observational progress towards the understanding of accretion disc and jets around compact objects. In the meeting, participants will discuss the latest results on the theoretical modelling, numerical simulations and observational findings."
  ],

  /* ---------- Scientific topics ---------- */
  topics: [
    { title: "Accretion & Outflows"},
    { title: "Active Galactic Nuclei" },
    { title: "X-ray Binaries"},
    { title: "Pulsars & Magnetars" },
    { title: "Cataclysmic Variables" },
  ],

  /* ---------- Important dates ---------- */
  importantDates: [
    { label: "Abstract submission opens", date: "20/12/2026" },
    { label: "Abstract submission deadline", date: "28/02/2027" },
    { label: "Notification of acceptance",  date: "20/03/2027" },
    { label: "Registration opens", date: "21/03/2027" },
    { label: "Registration closes", date: "21/04/2027" }, 
    { label: "Conference starts", date: "10/06/2027", highlight: true },
  ],

  /* ---------- Invited speakers ----------
     photo: optional path, e.g. "assets/img/speakers/name.jpg"
     (initials are shown when there is no photo)               */
  speakersNote: "Invited speakers will be announced soon.",
  speakers: [
    // { name: "Prof. Firstname Lastname", affiliation: "Institute", photo: "" },
  ],

  /* ---------- Programme ----------
     Leave days empty to show "Programme will be announced". */
  programmeNote: "The detailed programme will be posted here closer to the conference.",
  programme: [
    // { day: "Day 1 — Mon, 1 March 2027", sessions: [
    //     { time: "09:00 – 09:30", title: "Registration" },
    //     { time: "09:30 – 10:00", title: "Inauguration" },
    //     { time: "10:00 – 11:00", title: "Session 1: Accretion physics", speaker: "Chair: TBA" },
    // ]},
  ],

  /* ---------- Registration ---------- */
  registrationText: "Participation is by registration. Selected participants will be informed by email. No participation is allowed without a poster or an oral presentation.",
  fees: [
    { category: "Students (PhD / MSc)",     fee: "₹2,000, all-inclusive" },
    { category: "Postdocs",                 fee: "₹2,500, all-inclusive" },
    { category: "Faculty / Scientists",     fee: "₹4,000 + guest house accommodation charges" },
  ],
  accommodationText: "On-campus accommodation will be provided to the participants.",

  /* ---------- Committees ---------- */
  soc: [
    // { name: "Name", affiliation: "Institute" },
    { name: "Anuj Nandi", affiliation: "URSC" }  { name: "C. S Stalin", affiliation: "IIA" },
    { name: "C. S Stalin", affiliation: "IIA" },
    { name: "Gulab Chand Dewangan", affiliation: "IUCAA" },
    { name: "Indranil Chattopadhyay", affiliation: "ARIES" },
    { name: "Manoneeta Chakraborty", affiliation: "IITI" },
    { name: "Mayukh Pahari", affiliation: "IITH" },
    { name: "Samir Mandal", affiliation: "IIST" },
    { name: "Santabrata Das", affiliation: "IITG" },
    { name: "Sudip Bhattacharyya", affiliation: "TIFR" },
    { name: "Vikram Rana", affiliation: "RRI" },
  ],
  loc: [
    { name: "Mayukh Pahari", affiliation: "IIT Hyderabad" },
    { name: "Vishal Jadoliya", affiliation: "IIT Hyderabad" },
    { name: "Anurag Baruah", affiliation: "IIT Hyderabad" },
    { name: "Megha Tomer", affiliation: "IIT Hyderabad" },
  ],

  /* ---------- Venue & travel ---------- */
  venueText: "IIT Hyderabad's campus is at Kandi, Sangareddy, on the Mumbai Highway (NH-65), about 60 km from Rajiv Gandhi International Airport and roughly 50 km from Secunderabad railway station.",
  travel: [
    { mode: "By air",  text: "Rajiv Gandhi International Airport (HYD), Shamshabad — about 1.5 hours by cab via the Outer Ring Road." },
    { mode: "By rail", text: "Secunderabad, Hyderabad (Nampally) or Lingampally stations — about 1–1.5 hours by cab." },
  ],
  mapEmbed: "https://www.google.com/maps?q=IIT+Hyderabad+Kandi&output=embed",

  /* ---------- Contact ---------- */
  contactEmail: "retco2027@example.com",   // TODO
  contactPeople: [
     // { name: "Mayukh Pahari", email: "mayukh@phy.iith.ac.in" },
  ],

  /* ---------- Gallery (optional) ---------- */
  gallery: [
    // "assets/img/gallery/1.jpg",
  ],
};
