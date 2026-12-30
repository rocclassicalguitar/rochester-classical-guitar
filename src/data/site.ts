/**
 * Edit this file first.
 * Most of the words, links, and events on the site live here so you
 * don't have to hunt through page components to update content.
 */

export const site = {
  name: "Rochester Classical Guitar Society",
  shortName: "RCGS",
  tagline: "Concerts, salons, and community for classical guitar in Rochester.",
  description:
    "The Rochester Classical Guitar Society brings together performers, students, teachers, and listeners to celebrate the classical guitar.",
  city: "Rochester, NY",
  // TODO: replace with the society's real contact details.
  email: "hello@example.org",
  instagramUrl: "https://www.instagram.com/",
  facebookUrl: "https://www.facebook.com/",
};

export type SocietyEvent = {
  title: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  description: string;
  ticketUrl?: string;
};

// TODO: replace these examples with confirmed events.
export const events: SocietyEvent[] = [
  {
    title: "Guitar Salon",
    dateLabel: "Date to be announced",
    timeLabel: "Afternoon",
    venue: "Rochester, NY",
    description:
      "An informal performance opportunity for guitarists of all ages and abilities. Come to play, listen, and meet other players.",
  },
  {
    title: "Guest Artist Concert",
    dateLabel: "Date to be announced",
    timeLabel: "Evening",
    venue: "Rochester, NY",
    description:
      "A recital by a visiting classical guitarist, presented for students, members, and the wider Rochester music community.",
  },
  {
    title: "Rochester Guitar Festival",
    dateLabel: "Dates to be announced",
    timeLabel: "Multiple events",
    venue: "Rochester, NY",
    description:
      "Concerts, masterclasses, ensemble playing, and community events celebrating the guitar.",
  },
];

export const programs = [
  {
    title: "Concerts",
    description:
      "Recitals by local, regional, and visiting artists in intimate Rochester venues.",
  },
  {
    title: "Guitar Salon",
    description:
      "A welcoming, low-pressure place to try repertoire in front of supportive listeners.",
  },
  {
    title: "Education",
    description:
      "Masterclasses, workshops, and ensemble opportunities for players at every stage.",
  },
];
