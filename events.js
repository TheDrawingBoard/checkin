/* =====================================================================
   THE DRAWING BOARD — EVENTS
   Site-wide words, photos and artists live in content.js.
   ===================================================================== */


/* ---------------------------------------------------------------------
   EVENTS
   Copy one { ... } block, paste it below, and change the details.
   - id:        short name with dashes, no spaces (used in the page link)
   - series:    "live-music" or "coffee-collab" (see SERIES in content.js)
   - featured:  true to show it big at the top of the home page
   - start/end: "YYYY-MM-DDTHH:MM" in Tulsa local time (24-hour clock)
   - tickets:   one line per ticket type. "link" is the Stripe Payment Link
                for that ticket (see SETUP-GUIDE.md). Leave link "" until
                it's ready and the button will say "Tickets coming soon".
   - soldOut:   set to true to show "Sold out" on that ticket type
   - accent:    poster color when there's no flyer (brand red "#720010" or black "#1a1a1a")
   - image:     put the flyer in the images/ folder and write its name,
                e.g. "images/winter-flyer.jpg". Leave "" for a styled card.
   - imageTall: optional tall (4:5) version of the flyer, used on the home page tiles.
   - gallery:   photos from the night, shown as a grid on the event page,
                e.g. ["images/autumn-1.jpg", "images/autumn-2.jpg"]
   - photo:     picture for the event card when there's no flyer, e.g. "images/photos/tdb-14.webp"
                (if left out, the event uses its series photo)
   - doors:     doors-open time, e.g. "18:00" → "Doors open @ 6 PM — Music begins @ 7 PM"
   - tags:      extra labels on the card, e.g. ["All Ages"]
   - hidden:    true keeps an event off the site (handy for drafts)
   - button:    (per ticket) button wording, e.g. "Reserve your spot" (default "Get tickets")
   - soon:      (per ticket) wording while the link is empty (default "Tickets coming soon")
   Past events move to the "Past events" section automatically.
   --------------------------------------------------------------------- */

// Each event stays open for tickets/RSVPs until 12:00 AM the night of the show, so walk-ins can still buy.
// To close earlier or later, add  salesClose: "2026-12-04T22:00"  to that event.
window.EVENTS = [
  {
    id: "open-mic-night",
    title: "Reserved Open Mic Night",
    photo: "images/photos/show-1291.webp",
    doors: "18:00",
    tags: ["Open Mic", "All Welcome"],
    series: "live-music",
    featured: true,
    start: "2026-12-04T19:00",
    end:   "2026-12-04T21:00",
    venue: "Paréa Coffee",
    address: "10111 E 81st St, Suite A, Tulsa, OK 74133",
    image: "images/open-mic-flyer-16x9.jpg",   // Cydni's 16:9 flyer
    accent: "#720010",
    summary: "The Drawing Board: Page 10. We're celebrating our 10th experience across Tulsa, and this time the mic is open.",
    description: [
      "It's the end of the year and we're celebrating! Ten live music experiences across Tulsa, countless stories, one creative community. So for Page 10 we're bringing everyone together for something special this holiday season.",
      "This time, the mic is OPEN. Singers, musicians, poets, spoken-word artists, creatives: whatever your gift, there's room for you. Come share your talent, connect, and be part of the experience.",
      "Open mic spots are limited, so sign up early. Let's go back to the drawing board."
    ],
    lineup: [],
    details: [
      "Free admission. Reserve your spot ahead of time",
      "Doors open at 6 PM. Get there early for the best seats",
      "Show starts at 7 PM sharp",
      "Open mic spots are limited",
      "Free parking",
    ],
    refundPolicy: "",
    tickets: [
      { name: "Free Admission", price: 0, link: "#/event/open-mic-night/rsvp",
        button: "Reserve your spot", soldOut: false, note: "Quick form, no account needed" },
      { name: "Open Mic Performer Spot", price: 0, link: "#/event/open-mic-night/signup",   // opens the sign-up page
        button: "Sign up to perform", soon: "Sign-up link coming soon",
        soldOut: false, note: "Limited spots: singers, musicians, poets, creatives" },
    ],
    gallery: [],
    // Free RSVP page (#/event/open-mic-night/rsvp). Saves to the "RSVPs" tab of the sign-up sheet.
    // The Free Admission ticket links here. (Old Eventbrite page: https://www.eventbrite.com/e/the-drawing-board-page-10-open-mic-night-tickets-2005208321067)
    rsvp: { endpoint: "https://script.google.com/macros/s/AKfycbwgJAqsrdkYc23jaAFRPju7GRe8pIa2ZsOPJqU542chO-IgtDDSg3VjBpLYeVJcY-Xc/exec", capacity: 0, closed: false },
    // Performer sign-up form on this page. Entries land in the "Open Mic Sign-ups" Google Sheet.
    // endpoint = the Apps Script web app URL; closed: true stops new sign-ups.
    signup: {
      endpoint: "https://script.google.com/macros/s/AKfycbwgJAqsrdkYc23jaAFRPju7GRe8pIa2ZsOPJqU542chO-IgtDDSg3VjBpLYeVJcY-Xc/exec",
      closed: false,
      title: "Sign up to perform",
      intro: [
        "Thank you for your interest in sharing your gift with our creative community! Whether you're an established artist or simply exploring something new, this is a space to express yourself, connect with others, and share what you've been creating.",
        "The Drawing Board is about returning to the place where creativity begins: reconnecting with what God has placed inside of you and inviting Him into every part of your creative process.",
        "Please prepare a piece no longer than 2–3 minutes. There are no limits on genre or medium: music, spoken word, poetry, dance, visual art, storytelling, and everything in between. Our heart is simple: whatever you do, invite Jesus into your process.",
      ],
      types: ["Singing / Vocalist", "Musician / Instrumentation", "Spoken Word / Poetry", "Rap", "Visual Art", "Other"],
    },
  },

  {
    id: "harrison-new-frequency",
    title: "Feature: Harrison - New Frequency",
    photo: "images/photos/show-0703.webp",
    doors: "18:30",
    badgeLow: true,                            // date tag sits in the bottom corner so it doesn't cover the name on the flyer
    tags: [],
    series: "live-music",
    featured: true,
    start: "2027-01-15T19:00",
    end:   "2027-01-15T21:00",                 // end time is a guess (not shown on the cards), change if needed
    venue: "Chimera Cafe",
    address: "212 N Main St, Tulsa, OK 74103",
    image: "images/harrison-new-frequency-flyer-16x9.webp",
    accent: "#720010",
    summary: "A night of live music featuring Harrison at Chimera Cafe.",
    description: [
      "Join us Friday, January 15 at Chimera Cafe for Feature: Harrison - New Frequency, a night of live music with The Drawing Board. Doors open at 6:30 PM and the music starts at 7 PM."
    ],
    lineup: ["Harrison"],
    details: [
      "Doors open at 6:30 PM, music starts at 7 PM",
      "$15 per person, up to 10 tickets per order",
      "Each ticket gets its own QR code by email",
      "Chimera Cafe, 212 N Main St in downtown Tulsa",
    ],
    refundPolicy: "",
    // Live Stripe Payment Link (plink_1Urm1IAqmvWRxKiClQWpty28). Buyers can pick 1–10 tickets at checkout (set in Stripe).
    tickets: [
      { name: "General Admission", price: 15, link: "https://buy.stripe.com/3cI28qa6Z2Og2xgees08g01", soldOut: false, note: "Per person · up to 10 tickets per order" },
    ],
    gallery: [],
  },

  {
    id: "winter-wonder-session",
    title: "Winter Wonder Session",
    photo: "images/photos/show-0703.webp",
    doors: "18:00",
    tags: ["Christmas Edition"],
    series: "live-music",
    featured: true,
    start: "2026-12-19T18:30",
    end:   "2026-12-19T20:30",                 // end time is a guess, change if needed
    venue: "Chimera Cafe",
    address: "212 N Main St, Tulsa, OK 74103",
    image: "images/winter-wonder-flyer-16x9.webp",       // wide flyer: event page banner, event cards
    imageTall: "images/winter-wonder-flyer-4x5.webp",    // tall flyer: home page tile
    accent: "#720010",
    summary: "A cozy winter night of live music, art, and community at Chimera Cafe.",
    description: [
      "Join us Saturday, December 19 at Chimera Cafe for Winter Wonder Session, a cozy winter night of live music, art, and community with The Drawing Board. Doors open at 6 PM and the show starts at 6:30 PM.",
      "We'll share the lineup soon. Check back here or follow us on Instagram for updates."
    ],
    lineup: [],
    details: [
      "Doors open at 6 PM, show starts at 6:30 PM",
      "$15 per person, up to 10 tickets per order",
      "Each ticket gets its own QR code by email",
      "Chimera Cafe, 212 N Main St in downtown Tulsa",
    ],
    refundPolicy: "",
    // Live Stripe Payment Link (plink_1UjvtdAqmvWRxKiChsesG9YI). Buyers can pick 1–10 tickets at checkout (set in Stripe).
    tickets: [
      { name: "General Admission", price: 15, link: "https://buy.stripe.com/00waEW2Ex88A8VE5HW08g00", soldOut: false, note: "Per person · up to 10 tickets per order" },
    ],
    gallery: [],
  },

  {
    // TEST ONLY: unlisted, so it never shows in event lists or on the home page. Open it at #/event/test-ticketed-night
    id: "test-ticketed-night",
    title: "Test: Ticketed Night",
    unlisted: true,
    photo: "images/photos/show-0703.webp",
    doors: "18:30",
    tags: ["Test event", "All Ages"],
    series: "live-music",
    start: "2026-12-18T19:00",
    end:   "2026-12-18T21:30",
    venue: "Paréa Coffee",
    address: "10111 E 81st St, Suite A, Tulsa, OK 74133",
    image: "",
    accent: "#720010",
    summary: "A sample paid show at Paréa Coffee for testing ticket sales through Stripe. Not a real event.",
    description: [
      "This page is a test of how a ticketed Drawing Board night works on the website: pick your tickets, pay on Stripe's secure checkout, and get a receipt.",
      "Nothing here is real yet. The details and lineup are placeholders."
    ],
    lineup: ["Featured artist (to be announced)", "Opening set (to be announced)"],
    details: [
      "Doors open at 6:30 PM, music at 7 PM",
      "All ages",
      "Your Stripe receipt is your ticket. Show it at the door",
    ],
    refundPolicy: "Tickets are non-refundable, but you can transfer yours to a friend. Just reply to your receipt email.",
    // Stripe TEST-MODE link (sandbox): pay with card 4242 4242 4242 4242, any future date, any CVC. No real money.
    tickets: [
      { name: "General Admission", price: 15, link: "https://buy.stripe.com/test_7sY8wO6UN9cE5Js5HW08g03", soldOut: false, note: "" },
    ],
    gallery: [],
  },

  {
    id: "sample-winter-event",
    title: "Winter Session",            // SAMPLE — replace with the real next event
    hidden: true,                       // true = not shown on the site (remove this line to publish)
    photo: "images/photos/show-1291.webp",
    doors: "18:00",
    tags: ["All Ages"],
    series: "live-music",
    featured: true,
    start: "2026-12-12T19:00",
    end:   "2026-12-12T21:30",
    venue: "Venue name",
    address: "Street address, Tulsa, OK",
    image: "",
    accent: "#720010",
    summary: "An intimate night of live music, art, and community.",
    description: [
      "This is sample text. Describe the night here: who's performing, what to expect, and what to bring.",
      "Each item in this list becomes its own paragraph."
    ],
    lineup: ["Performer one", "Performer two"],
    details: [
      "Doors open 30 minutes before start",
      "All ages",
    ],
    refundPolicy: "Tickets are non-refundable, but you can transfer yours to a friend. Just reply to your receipt email.",
    tickets: [
      { name: "General Admission", price: 20, link: "", soldOut: false, note: "" },
      { name: "Early Bird",        price: 15, link: "", soldOut: true,  note: "Limited quantity" },
    ],
    gallery: [],
  },

  {
    id: "autumn-acoustics",
    title: "Autumn Acoustics",
    photo: "images/photos/tdb-09.webp",
    series: "live-music",
    doors: "18:00",
    start: "2026-11-06T19:00",
    end:   "2026-11-06T21:00",
    venue: "Inheritance Kitchen + Juicery",
    address: "108 S Detroit Ave, Tulsa, OK 74120",
    image: "images/autumn-acoustics-flyer-16x9.webp",
    accent: "#1a1a1a",
    summary: "An acoustic evening at Inheritance Kitchen + Juicery.",
    description: [
      "Welcome to a night you won't forget. A night of live music, community and the kind of creativity that comes alive when we gather together.",
      "A cozy night of acoustic sets as the season turned."
    ],
    lineup: [],
    details: [],
    refundPolicy: "",
    tickets: [
      { name: "General Admission", price: 15, link: "", soldOut: true, note: "" },
    ],
    gallery: [],
  },

  // ---- Past experiences (details from Eventbrite) ----
  {
    id: "summer-sessions-sep",
    title: "Summer Sessions",
    hidden: true,                       // only used by the check-in app (not shown on the website)
    series: "live-music",
    doors: "17:30",
    start: "2026-09-12T18:30",
    end:   "2026-09-12T21:00",
    venue: "Sunny Rae Room",
    address: "107 N Armstrong St, Bixby, OK 74008",
    image: "",
    accent: "#1a1a1a",
    summary: "",
    description: [],
    lineup: [],
    details: [],
    refundPolicy: "",
    tickets: [
      { name: "General Admission", price: 15, link: "", soldOut: true, note: "" },
    ],
    gallery: [],
  },

  {
    id: "summer-sessions",
    title: "Summer Sessions",
    photo: "images/photos/tdb-17.webp",
    series: "live-music",
    doors: "18:00",
    start: "2026-06-26T19:00",
    end:   "2026-06-26T21:00",
    venue: "Sunny Rae Room",
    address: "107 N Armstrong St, Bixby, OK 74008",
    image: "images/summer-sessions-flyer-16x9.webp",
    accent: "#1a1a1a",
    summary: "A summer night of live music at Sunny Rae Room in Bixby.",
    description: [
      "Welcome to a night you won't forget. A night of live music, community and the kind of creativity that comes alive when we gather together."
    ],
    lineup: [],
    details: [],
    refundPolicy: "",
    tickets: [
      { name: "General Admission", price: 15, link: "", soldOut: true, note: "" },
    ],
    gallery: [],
  },

  {
    id: "the-second-draft",
    title: "The Second Draft",
    photo: "images/photos/tdb-29.webp",
    series: "live-music",
    doors: "18:00",
    start: "2026-05-22T19:00",
    end:   "2026-05-22T21:00",
    venue: "She Brews Coffee Roasters",
    address: "1 N Lewis Ave, Tulsa, OK 74110",
    image: "images/second-draft-flyer-16x9.webp",
    accent: "#1a1a1a",
    summary: "Our second gathering, at She Brews Coffee Roasters.",
    description: [
      "Welcome to a night you won't forget. A night of live music, community and the kind of creativity that comes alive when we gather together."
    ],
    lineup: [],
    details: [],
    refundPolicy: "",
    tickets: [
      { name: "General Admission", price: 15, link: "", soldOut: true, note: "" },
    ],
    gallery: [],
  },

  {
    id: "the-first-draft",
    title: "The First Draft",
    photo: "images/photos/show-0624.webp",
    photoPos: "center 40%",
    series: "live-music",
    doors: "19:00",
    start: "2026-03-20T20:00",
    end:   "2026-03-20T22:00",
    venue: "Paréa Coffee",
    address: "10111 E 81st St, Suite A, Tulsa, OK 74133",
    image: "images/first-draft-flyer-16x9.webp",
    accent: "#1a1a1a",
    summary: "Where it all began: our first gathering, sold out at Paréa Coffee.",
    description: [
      "The Drawing Board's inaugural gathering: The First Draft. An unfiltered, raw evening of pure live music magic."
    ],
    lineup: [],
    details: [],
    refundPolicy: "",
    tickets: [
      { name: "General Admission", price: 15, link: "", soldOut: true, note: "Sold out" },
    ],
    gallery: [],
  },
];
