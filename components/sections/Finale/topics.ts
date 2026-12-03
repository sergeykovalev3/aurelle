export type Topic = {
  id: string;
  label: string;
  title: string;
  lead: string;
  entries: readonly { head: string; body: string }[];
};

export const topics: readonly Topic[] = [
  {
    id: "instagram",
    label: "Instagram",
    title: "@maison.aurelle",
    lead: "Notes from the workshop, posted when there is something to show.",
    entries: [
      { head: "Copper, 6 a.m.", body: "First steam off the bergamot peel." },
      { head: "Barrel No. 14", body: "Day sixty of ninety. The resin has turned darker." },
      { head: "Wax and thread", body: "Closing the first hundred flacons of the batch." },
    ],
  },
  {
    id: "journal",
    label: "Journal",
    title: "The journal",
    lead: "Longer pieces on materials and the people who grow them.",
    entries: [
      { head: "Three years for one root", body: "Why orris is dried so long before anyone distils it." },
      { head: "Picking before nine", body: "A May morning among the rose rows of Isparta." },
      { head: "What oak does to alcohol", body: "Ninety days, no light, and a rounder first hour." },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    title: "Visit the atelier",
    lead: "Fittings are by appointment, one person at a time.",
    entries: [
      { head: "Write", body: "atelier@aurelle.example" },
      { head: "Call", body: "+33 1 00 00 00 00" },
      { head: "Hours", body: "Tuesday to Saturday, 11:00 – 18:00" },
    ],
  },
  {
    id: "privacy",
    label: "Privacy",
    title: "Privacy",
    lead: "This is a concept site. Nothing you type leaves your browser.",
    entries: [
      { head: "Email field", body: "The address is checked on screen and then forgotten." },
      { head: "Cookies", body: "None are set by this site." },
      { head: "Analytics", body: "No tracking scripts are loaded." },
    ],
  },
];
