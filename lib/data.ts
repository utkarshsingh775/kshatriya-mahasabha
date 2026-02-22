export interface Leader {
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  image: string;
  phone?: string;
}

export interface StateData {
  id: string;
  nameHi: string;
  nameEn: string;
  leaders: Leader[];
}

export const navLinks = [
  { hi: "हमारे बारे में", en: "About", href: "#about" },
  { hi: "ध्येय", en: "Mission", href: "#mission" },
  { hi: "राष्ट्रीय नेतृत्व", en: "National Team", href: "#national" },
  { hi: "राज्य नेतृत्व", en: "State Leaders", href: "#states" },
  { hi: "डेटाबेस", en: "Directory", href: "#directory" },
  { hi: "गैलरी", en: "Gallery", href: "#gallery" },
  { hi: "कार्यक्रम", en: "Events", href: "#events" },
  { hi: "संपर्क", en: "Contact", href: "#contact" },
];

// ──────────────────────────────────────────────────────────────
// NATIONAL LEADERSHIP (राष्ट्रीय समिति)
// To update a leader:  change name / role / image path below.
// Images: place photos in  public/images/leaders/  and reference
//         them as "/images/leaders/filename.jpg"
// ──────────────────────────────────────────────────────────────
export const nationalLeadership: Leader[] = [
  {
    name: "श्री सुन्दर सिंह राणा जी",
    nameEn: "Shri Sundar Singh Rana Ji",
    role: "राष्ट्रीय अध्यक्ष",
    roleEn: "National President",
    image: "/images/leaders/sundarsinghrana.jpg",
  },
  {
    name: "श्री फूल सिंह जादौन जी",
    nameEn: "Shri Phool Singh Jadon Ji",
    role: "राष्ट्रीय उपाध्यक्ष",
    roleEn: "National Vice President",
    image: "/images/leaders/phoolsinghjadonji.jpg",
  },
  {
    name: "श्री दिनेश पवार जी",
    nameEn: "Shri Dinesh Pawar Ji",
    role: "राष्ट्रीय उपाध्यक्ष",
    roleEn: "National Vice President",
    image: "/images/leaders/dineshpawar.jpg",
  },
  {
    name: "श्री प्रेम सिंह भाटी जी",
    nameEn: "Shri Prem Singh Bhatti Ji",
    role: "राष्ट्रीय कोषाध्यक्ष",
    roleEn: "National Treasurer",
    image: "/images/leaders/premSinghBhati.jpg",
  },
  {
    name: "श्री वेद प्रकाश जी",
    nameEn: "Shri Ved Prakash Ji",
    role: "वरिष्ठ महामंत्री",
    roleEn: "Senior General Secretary",
    image: "/images/leaders/vedprakash.jpg",
  },
  {
    name: "श्री राकेश सिंह चौहान",
    nameEn: "Shri Rakesh Singh Chauhan",
    role: "महामंत्री",
    roleEn: "General Secretary",
    image: "/images/leaders/rakeshsinghchauahn.jpg",
  },
  {
    name: "श्री नीरज सिंह चौहान जी",
    nameEn: "Shri Neeraj Singh Chauhan Ji",
    role: "महामंत्री",
    roleEn: "General Secretary",
    image: "/images/leaders/neerajsinghchahan.jpg",
  },
  {
    name: "Dr. R.K. Singh Ji",
    nameEn: "Dr. R.K. Singh Ji",
    role: "IT Cell अध्यक्ष",
    roleEn: "IT Cell President",
    image: "/images/leaders/drrksinghjinew.jpg",
  },
];

// ──────────────────────────────────────────────────────────────
// STATE LEADERSHIP (प्रदेश नेतृत्व)
// Names are "शीघ्र घोषित" (To be announced) for now.
// Replace with real names when available.
// ──────────────────────────────────────────────────────────────
const statePositions: Leader[] = [
  { name: "", nameEn: "", role: "प्रदेश अध्यक्ष", roleEn: "State President", image: "" },
  { name: "", nameEn: "", role: "प्रदेश उपाध्यक्ष", roleEn: "State Vice President", image: "" },
  { name: "", nameEn: "", role: "प्रदेश महामंत्री", roleEn: "State General Secretary", image: "" },
  { name: "", nameEn: "", role: "प्रदेश कोषाध्यक्ष", roleEn: "State Treasurer", image: "" },
];

export const statesData: StateData[] = [
  { id: "RJ", nameHi: "राजस्थान", nameEn: "Rajasthan", leaders: statePositions },
  { id: "UP", nameHi: "उत्तर प्रदेश", nameEn: "Uttar Pradesh", leaders: statePositions },
  { id: "MP", nameHi: "मध्य प्रदेश", nameEn: "Madhya Pradesh", leaders: statePositions },
  { id: "MH", nameHi: "महाराष्ट्र", nameEn: "Maharashtra", leaders: statePositions },
  { id: "GJ", nameHi: "गुजरात", nameEn: "Gujarat", leaders: statePositions },
  { id: "BR", nameHi: "बिहार", nameEn: "Bihar", leaders: statePositions },
  { id: "HR", nameHi: "हरियाणा", nameEn: "Haryana", leaders: statePositions },
  { id: "PB", nameHi: "पंजाब", nameEn: "Punjab", leaders: statePositions },
  { id: "KA", nameHi: "कर्नाटक", nameEn: "Karnataka", leaders: statePositions },
  { id: "TN", nameHi: "तमिलनाडु", nameEn: "Tamil Nadu", leaders: statePositions },
  { id: "WB", nameHi: "पश्चिम बंगाल", nameEn: "West Bengal", leaders: statePositions },
  { id: "DL", nameHi: "दिल्ली", nameEn: "Delhi", leaders: statePositions },
  { id: "JH", nameHi: "झारखंड", nameEn: "Jharkhand", leaders: statePositions },
  { id: "UK", nameHi: "उत्तराखंड", nameEn: "Uttarakhand", leaders: statePositions },
  { id: "CG", nameHi: "छत्तीसगढ़", nameEn: "Chhattisgarh", leaders: statePositions },
];

// ──────────────────────────────────────────────────────────────
// GALLERY IMAGES
// Add photos to  public/images/gallery/  and list them here.
// ──────────────────────────────────────────────────────────────
export interface GalleryImage {
  src: string;
  captionHi: string;
  captionEn: string;
}

export const galleryImages: GalleryImage[] = [
  { src: "/images/gallery/1000070276.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070280.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070283.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070284.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070285.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070287.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070290.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070293.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070294.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070295.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070300.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070303.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070306.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070307.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070310.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070311.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070312.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070314.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070316.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
  { src: "/images/gallery/1000070317.jpg", captionHi: "क्षत्रिय महासभा कार्यक्रम", captionEn: "Kshatriya Mahasabha Event" },
];

// ──────────────────────────────────────────────────────────────
// KSHATRIYA DIRECTORY
// Searchable database of leaders across India.
// ──────────────────────────────────────────────────────────────
export interface DirectoryEntry {
  id: number;
  nameHi: string;
  nameEn: string;
  roleHi: string;
  roleEn: string;
  stateHi: string;
  stateEn: string;
  image: string;
}

function buildDirectory(): DirectoryEntry[] {
  let id = 1;
  const entries: DirectoryEntry[] = [];

  for (const leader of nationalLeadership) {
    entries.push({
      id: id++,
      nameHi: leader.name,
      nameEn: leader.nameEn,
      roleHi: leader.role,
      roleEn: leader.roleEn,
      stateHi: "राष्ट्रीय",
      stateEn: "National",
      image: leader.image,
    });
  }

  for (const state of statesData) {
    for (const leader of state.leaders) {
      if (!leader.name && !leader.nameEn) continue;
      entries.push({
        id: id++,
        nameHi: leader.name,
        nameEn: leader.nameEn,
        roleHi: leader.role,
        roleEn: leader.roleEn,
        stateHi: state.nameHi,
        stateEn: state.nameEn,
        image: leader.image,
      });
    }
  }

  return entries;
}

export const directoryEntries = buildDirectory();

export const allStatesForFilter = [
  { hi: "राष्ट्रीय", en: "National" },
  ...statesData.map((s) => ({ hi: s.nameHi, en: s.nameEn })),
];

export const allRolesForFilter = Array.from(
  new Set(directoryEntries.map((e) => e.roleEn))
).map((roleEn) => {
  const match = directoryEntries.find((e) => e.roleEn === roleEn);
  return { hi: match?.roleHi || roleEn, en: roleEn };
});

export const interestAreasHi = [
  "सामाजिक सेवा",
  "शिक्षा",
  "युवा नेतृत्व",
  "संगठन निर्माण",
  "मीडिया एवं प्रचार",
  "वित्तीय सहयोग",
  "अन्य",
];

export const interestAreasEn = [
  "Community Service",
  "Education",
  "Youth Leadership",
  "Organization Building",
  "Media & Outreach",
  "Financial Support",
  "Other",
];
