import type { ReactElement } from "react";

const ACCENT = "#b5562e";
const INK = "#2b2118";

/* Original cover illustrations, drawn on a 672 x 1000 canvas */
function EmergencyMotif() {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="336" cy="650" r="170" stroke={ACCENT} strokeWidth="3" opacity="0.35" />
      <circle cx="336" cy="650" r="130" stroke={ACCENT} strokeWidth="3.5" opacity="0.55" />
      <circle cx="336" cy="650" r="90" stroke={ACCENT} strokeWidth="4.5" opacity="0.85" />
      <circle cx="336" cy="650" r="44" fill={ACCENT} stroke="none" />
      <path d="M142 650h26M504 650h26M336 446v26M336 828v26" stroke={INK} strokeWidth="5" />
      <path d="M96 650H262L290 590L336 722L378 650H576" stroke={INK} strokeWidth="6" />
    </g>
  );
}

function GymMotif() {
  const plate = { stroke: INK, strokeWidth: 5, fill: "rgba(43,33,24,0.08)" };
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <line x1="170" y1="650" x2="502" y2="650" stroke={INK} strokeWidth="14" />
      <rect x="100" y="560" width="36" height="180" rx="9" {...plate} />
      <rect x="142" y="590" width="28" height="120" rx="7" {...plate} />
      <rect x="502" y="590" width="28" height="120" rx="7" {...plate} />
      <rect x="536" y="560" width="36" height="180" rx="9" {...plate} />
      <path d="M170 785Q336 850 502 785" fill="none" stroke={ACCENT} strokeWidth="4" strokeDasharray="4 12" />
    </g>
  );
}

function FinMotif() {
  const bars = [
    { x: 179, h: 110 },
    { x: 264, h: 190 },
    { x: 349, h: 150 },
    { x: 434, h: 260 },
  ];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M130 800H542" fill="none" stroke={INK} strokeWidth="5" />
      {/* dashed: the project is still a plan */}
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y={800 - b.h} width="60" height={b.h} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="10 10" />
      ))}
      <polyline points="209,660 294,580 379,620 464,510" fill="none" stroke={ACCENT} strokeWidth="6" strokeDasharray="4 14" />
      <circle cx="464" cy="510" r="14" fill={ACCENT} />
    </g>
  );
}

export type Project = {
  id: "gym" | "emergency" | "finsight";
  slot: "left" | "center" | "right";
  numeral: string;
  status: string;
  coverTitle: string; // use \n for line breaks on the cover
  name: string;
  subtitle: string;
  footer: string;
  frame: string;
  textInk: string;
  delay: string;
  what: string;
  stepsLabel: string;
  steps: string[];
  stackLabel: string;
  stack: string[];
  Motif: () => ReactElement;
};

/* Edit the text here to change what each book says */
export const projects: Project[] = [
  {
    id: "gym",
    slot: "left",
    numeral: "I",
    status: "Group project",
    coverTitle: "Gym\nFitness\nTracker",
    name: "Gym Fitness Tracker",
    subtitle: "Track workouts and calories.",
    footer: "Java · Android · OOP",
    frame: "#363126",
    textInk: "#31291e",
    delay: "0.2s",
    what: "A group-built Android fitness app in Java. I served as team leader, coordinating tasks and supporting the team through delivery.",
    stepsLabel: "What it does",
    steps: [
      "Users register, log in, and manage their profile information.",
      "Workouts can be added to a history, listed, and removed.",
      "Total calories and average workout duration are calculated from that history.",
      "The app is organized with object-oriented classes and Android Studio activities.",
    ],
    stackLabel: "Built with",
    stack: ["Java", "Android Studio", "OOP"],
    Motif: GymMotif,
  },
  {
    id: "emergency",
    slot: "center",
    numeral: "II",
    status: "In development",
    coverTitle: "Emergency\nAssistance",
    name: "Emergency Assistance App",
    subtitle: "One button to ask for help.",
    footer: "Java · Android · SMS",
    frame: "#945a3e",
    textInk: "#4b281a",
    delay: "0s",
    what: "An Android app that gathers emergency actions on one screen. The SOS button starts a 5-second countdown you can cancel, then texts your saved contact your name, blood type and last known location.",
    stepsLabel: "How it is built",
    steps: [
      "Police, fire and ambulance screens open the dialer or a pre-written SMS with your details.",
      "Car help opens a Maps search for gas stations or towing, the camera for an accident photo, the dialer for your contact, or a pre-written SMS with your location, and lists breakdown steps.",
      "A medical report is stored on the phone with SharedPreferences. There is no server.",
      "A shared base screen applies the look once, using inheritance.",
      "Also: Bluetooth on/off, paired and nearby device lists, and rotation driven by the accelerometer.",
    ],
    stackLabel: "Built with",
    stack: ["Java", "Android Studio", "Intents", "SmsManager"],
    Motif: EmergencyMotif,
  },
  {
    id: "finsight",
    slot: "right",
    numeral: "III",
    status: "Concept",
    coverTitle: "FinSight\nAI",
    name: "FinSight AI",
    subtitle: "An idea for understanding spending.",
    footer: "Upcoming · not built yet",
    frame: "#566044",
    textInk: "#293024",
    delay: "0.35s",
    what: "A concept I have not started building yet: an assistant that would look at a person's financial activity, describe their spending habits, estimate upcoming expenses and suggest what to do about them.",
    stepsLabel: "Planned approach",
    steps: [
      "A web frontend would show financial activity and the assistant's insights.",
      "A Python API would connect that data to an AI layer.",
      "The AI layer would look for spending habits and estimate upcoming expenses.",
      "An assistant would turn those estimates into personal suggestions.",
    ],
    stackLabel: "Planned stack",
    stack: ["React", "Python", "AI API"],
    Motif: FinMotif,
  },
];
