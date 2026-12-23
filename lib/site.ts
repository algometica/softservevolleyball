export const clubEmail = "hello@supernovavolleyballclub.ca";
export const paymentsEmail = "payments@supernovavolleyballclub.ca";
export const clubName = "Super Nova Volleyball Club";
export const siteUrl = "https://supernovavolleyballclub.ca";
export const instagramUrl = "https://www.instagram.com/supernovavolleyballclub";
export const clinicRegisterUrl = "https://forms.gle/JkUCnTrKQBxZBiRd7";
export const u16TravelApplicationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSerw0g4LulEazrQE5N_OnfiFcGQc26CWKx6wUiwB_Rmt3tKAw/viewform";

export const sectionTitleClass =
  "text-[40px] font-bold tracking-[-0.04em] sm:text-[56px]";
export const sectionEyebrowClass =
  "text-[17px] font-semibold tracking-tight text-pink";

export const navLinks = [
  { href: "/#apply", label: "Apply" },
  { href: "/#team", label: "Team" },
  { href: "/#coaches", label: "Coaches" },
  { href: "/#season", label: "Season" },
  { href: "/#contact", label: "Contact" },
] as const;

export const clinic = {
  title: "2 day clinic",
  headline: "Serve. Set. Hit. Repeat.",
  location: "Peace Portal Church",
  dates: "15 and 22 November",
  time: "7 to 9pm",
  ages: "U15 to U16",
} as const;

export const tryouts = {
  dates: "10 December",
  day: "Thursday",
  time: "7 to 9pm",
  location: "Xw'epiteng Elementary",
  address: "18035 8 Ave, Surrey, BC",
  ages: "U16 girls, born 2011 or later",
  fee: "$35",
} as const;

export const u14Tryouts = {
  dates: "15 November",
  day: "Sunday",
  time: "7 to 8pm",
  location: "Peace Portal Church",
  address: "15128 27B Ave, Surrey, BC",
  ages: "U14 girls, born in 2013",
  fee: "$35",
} as const;

export const u14Training = [
  { day: "Monday", time: "5 to 7pm" },
  { day: "Day 2, tentative", time: "5 to 7pm" },
] as const;

export const coaches = [
  {
    name: "Jaida",
    src: "/u16-jaida.jpg",
    alt: "Coach Jaida, Super Nova Volleyball Club",
    bio: "Sport science professional with 11-plus years of volleyball and 4 years of youth coaching. Multiple NCCP certifications. Head and assistant coach with West Coach Volleyball Club, developing U15 to U18 athletes. Youth sport programming with the City of Langley and the Township of Langley.",
  },
  {
    name: "Nicole",
    src: "/u16-nicole.jpg",
    alt: "Coach Nicole, Super Nova Volleyball Club",
    bio: "11-plus years of volleyball across school, club, and adult leagues. 3.5 years as an assistant coach with junior and senior girls teams. First Aid, CPR, and concussion training.",
  },
  {
    name: "Tomáš",
    src: "/coach-tomas.jpg",
    alt: "Coach Tomáš, Super Nova Volleyball Club",
    bio: "From Prague, Czech Republic. Tomáš brings elite European technical training to Super Nova: ball-handling precision, spatial awareness, and an international view of the game.",
  },
] as const;
