/*
 * All the words on the site live here.
 *
 * Inline marks you can use in any text:
 *   ==text==   yellow highlighter
 *   **text**   bold
 *   *text*     italic
 *   [[text]]   a to-do placeholder (shows as grey handwriting). Search for "[[" to find every gap.
 *
 * Voice: first person, plain, short, concrete. Impact first, then the story.
 * Only claims I can defend in an interview. Estimates are labelled.
 */

export type Block =
  | { t: 'mono'; text: string }
  | { t: 'title'; text: string }
  | { t: 'hook'; text: string }
  | { t: 'body'; text: string; lg?: boolean }
  | { t: 'note'; text: string; rot?: number }
  | { t: 'q'; text: string }
  | { t: 'small'; text: string }
  | { t: 'todo'; text: string }
  | { t: 'bignum'; value: string; label: string; sub: string }
  | { t: 'card'; title: string; rows: [string, string][] }
  | { t: 'list'; kind: 'pins' | 'stages' | 'beyond'; start?: number; items: [string, string][] }
  | { t: 'nums'; items: [string, string][] }
  | { t: 'link'; text: string; to: string }
  | { t: 'sketch'; sketch: string; h: number; note?: string; w?: number }
  | { t: 'contact'; items: [string, string][] };

export type Abs =
  | { t: 'scrap'; x: number; y: number; w: number; sketch: string; h: number; rot: number; tape: Tape; bg?: string; cap?: string; to?: string; pins?: boolean; big?: boolean }
  | { t: 'postit'; x: number; y: number; w: number; rot: number; title: string; text: string; sub?: string; bg?: string }
  | { t: 'note'; x: number; y: number; w: number; rot: number; text: string; to?: string; muted?: boolean }
  | { t: 'card'; x: number; y: number; w: number; rot: number; title: string; ordered?: string[]; rows?: [string, string][] }
  | { t: 'log'; x: number; y: number; w: number; rot: number; bg?: string; title: string; tried: string; who: string; said: string; so: string }
  | { t: 'small'; x: number; y: number; w: number; text: string }
  | { t: 'routine'; x: number; y: number; w: number; label: string; text: string };

export type Tape = 'pink' | 'green' | 'blue' | 'yellow';
export type Page = { flow?: Block[]; flowTop?: number; abs?: Abs[] };
export type Spread = { L: Page; R: Page };

export const REC = 'Screens recreated for this portfolio with fictional patient data.';

/* ------------------------------------------------------------------ sections + projects */

export type Section = { id: string; name: string; colors: { bg: string; fg: string; dimBg: string; dimFg: string } };
export const SECTIONS: Section[] = [
  { id: 'featured', name: 'Featured', colors: { bg: '#2A4BB8', fg: '#ffffff', dimBg: '#D3DAF0', dimFg: '#4f5a80' } },
  { id: 'clinician', name: 'Clinician tools', colors: { bg: '#3E8E83', fg: '#ffffff', dimBg: '#D3E7E3', dimFg: '#4a6864' } },
  { id: 'hands', name: 'Built with my hands', colors: { bg: '#E3BC4E', fg: '#22252b', dimBg: '#F3E7C2', dimFg: '#6e6240' } },
  { id: 'people', name: 'People & writing', colors: { bg: '#E9A8C4', fg: '#22252b', dimBg: '#F5DFE9', dimFg: '#725664' } },
];

const TODO_LINE = '[[one line: what you made, and who it was for]]';

export type Project = { id: string; sec: number; label: string; name: string; sketch: string; desc: string; caseId?: string; recreated?: boolean };
export const PROJECTS: Project[] = [
  { id: 'dailylens', sec: 0, label: 'Daily Lens', name: 'APC Daily Lens', sketch: 'dash', recreated: true, caseId: 'dailylens',
    desc: 'A dashboard for clinicians who see patients in their homes. One view pulls their day from 10+ systems, and AI captures notes and suggests tasks.' },
  { id: 'empower', sec: 0, label: 'Empower', name: 'Empower', sketch: 'consent', caseId: 'empower',
    desc: 'A consent framework for people managing rare metabolic conditions, co-designed with them, with Microsoft Research and Olin.' },
  { id: 'pawfect', sec: 0, label: 'Pawfect Match', name: 'Pawfect Match', sketch: 'pet', caseId: 'pawfect',
    desc: 'A speculative AI adoption concept set 5 to 10 years out. User research and a Figma prototype.' },
  { id: 'brailler', sec: 0, label: 'Brailler', name: 'Brailler repair', sketch: 'brailler', caseId: 'brailler',
    desc: 'Making Brailler cleaning and repair possible worldwide, for Perkins School for the Blind. Research with 11 technicians.' },
  { id: 'offline', sec: 1, label: 'Offline EMR', name: 'Offline EMR', sketch: 'tablet', recreated: true,
    desc: "Care doesn't stop when the signal does. I led the UX exploration, prototyping and feedback sessions for working without a connection." },
  { id: 'pacm', sec: 1, label: 'PACM', name: 'PACM redesigns', sketch: 'pacm', recreated: true, desc: TODO_LINE },
  { id: 'mdworkflow', sec: 1, label: 'MD Workflow', name: 'MD Workflow', sketch: 'list', recreated: true, desc: TODO_LINE },
  { id: 'guideline', sec: 1, label: 'Guidelines', name: 'Clinical Guideline Tool', sketch: 'tree', recreated: true, desc: TODO_LINE },
  { id: 'pathway', sec: 1, label: 'Pathways', name: 'Pathway and palliative journeys', sketch: 'journey', recreated: true, desc: TODO_LINE },
  { id: 'agent', sec: 1, label: 'Journey agent', name: 'Journey Generator agent', sketch: 'agent', recreated: true, desc: TODO_LINE },
  { id: 'brailldle', sec: 2, label: 'Brailldle', name: 'Brailldle', sketch: 'brailldle', desc: 'Won MakeMIT. ' + TODO_LINE },
  { id: 'balloon', sec: 2, label: 'Eclipse balloon', name: 'NASA eclipse balloon', sketch: 'balloon', desc: TODO_LINE },
  { id: 'fsae', sec: 2, label: 'Formula SAE', name: 'Formula SAE cockpit', sketch: 'fsae', desc: TODO_LINE },
  { id: 'solar', sec: 2, label: 'Solar irrigation', name: 'Solar irrigation', sketch: 'solar', desc: TODO_LINE },
  { id: 'orrery', sec: 2, label: 'Orrery', name: 'Orrery', sketch: 'orrery', desc: TODO_LINE },
  { id: 'henna', sec: 2, label: 'Henna robot', name: 'Henna robot', sketch: 'henna', desc: TODO_LINE },
  { id: 'failure', sec: 3, label: 'Failure Panels', name: 'Failure Panels', sketch: 'panel', caseId: 'failure',
    desc: 'Fireside-chat panels where designers talk about failing and what they learned. People asked for a much longer session.' },
  { id: 'aidojo', sec: 3, label: 'AI Dojo', name: 'AI Dojo office hours', sketch: 'laptop',
    desc: 'Office hours for our internal AI course. I was one of the first of 30 designers on my team to finish it.' },
  { id: 'pods', sec: 3, label: 'Mentor pods', name: 'Mentorship pods', sketch: 'pods', desc: 'I lead mentorship pods at Optum. [[what a pod is and how it runs]]' },
  { id: 'podcast', sec: 3, label: 'Podcast', name: 'Find Your Voice podcast', sketch: 'mic', desc: "An internal podcast I lead. [[what it's about]]" },
  { id: 'stem', sec: 3, label: 'STEM', name: 'Dearborn STEM partnership', sketch: 'stem', desc: TODO_LINE },
  { id: 'papers', sec: 3, label: 'Papers', name: 'Four published papers', sketch: 'papers',
    desc: 'Three in IEEE Frontiers in Education and one on high-altitude ballooning. [[titles and links]]' },
];

/* ------------------------------------------------------------------ home */

export const HOME = {
  role: 'Product designer at Optum · mechanical engineer from Olin',
  kicker: 'p. 1 · before anything gets designed',
  question: "What's the problem behind the problem?",
  intro: 'I find it by sitting with people while they work and asking one more why. Three times, that changed what we designed.',
  arrow: '→ the evidence is taped in on the right',
  hint: 'click a scrap for the 30-second version',
  scraps: [
    { id: 'dailylens', x: 44, y: 56, w: 320, h: 150, rot: -3, sketch: 'dash', tape: 'pink' as Tape, bg: '#fff',
      name: 'APC Daily Lens', cap: '~$15M efficiency savings to date', capNote: '(internal figure)',
      thirty: [['Role:', 'I led research, synthesis and prototyping.'],
               ['Reframe:', 'APCs had the data. They were "juggling jello" across 10+ systems.'],
               ['Outcome:', '~$15M efficiency savings to date (internal figure). Phase one delivered.']] as [string, string][] },
    { id: 'brailler', x: 342, y: 300, w: 236, h: 104, rot: 4, sketch: 'brailler', tape: 'green' as Tape, bg: '#FFF6CF',
      name: 'Brailler repair', cap: '11 technicians worldwide. Parts took weeks.', capNote: '',
      thirty: [['Role:', '[[your role]]'],
               ['Reframe:', 'We started with the people typing on braillers and ended with the technicians repairing them. The real problem was weeks-long waits for parts.'],
               ['Outcome:', '[[what came of it]]']] as [string, string][] },
    { id: 'pawfect', x: 66, y: 494, w: 256, h: 104, rot: -2, sketch: 'pet', tape: 'blue' as Tape, bg: '#fff',
      name: 'Pawfect Match', cap: 'A speculative adoption concept, 5 to 10 years out.', capNote: '',
      thirty: [['Role:', '[[your role]]'],
               ['What:', 'A speculative AI adoption concept, set 5 to 10 years out.'],
               ['Outcome:', 'Insights from user research and a Figma prototype. Never shipped.']] as [string, string][] },
  ],
};

/* ------------------------------------------------------------------ work section spreads */

const sc = (id: string, x: number, y: number, w: number, h: number, rot: number, tape: Tape, bg = '#fff'): Abs => {
  const p = PROJECTS.find((q) => q.id === id)!;
  return { t: 'scrap', x, y, w, h, rot, tape, bg, sketch: p.sketch, to: `#/work/${SECTIONS[p.sec].id}/${id}`,
    cap: `**${p.name}**${p.recreated ? ' {{recreated}}' : ''}\n${p.desc}` };
};

export const WORK: Record<string, Spread> = {
  featured: {
    L: { abs: [sc('dailylens', 34, 160, 530, 270, -1.5, 'pink'),
               { t: 'note', x: 56, y: 648, w: 360, rot: -2, text: 'four case studies. every scrap opens its story →' }] },
    R: { abs: [sc('empower', 36, 44, 260, 160, -3, 'green'), sc('pawfect', 318, 70, 244, 160, 3, 'pink'),
               sc('brailler', 124, 420, 300, 150, 1.5, 'yellow', '#FFF6CF')] },
  },
  clinician: {
    L: { abs: [sc('offline', 36, 160, 262, 130, -2.5, 'blue'), sc('pacm', 318, 152, 250, 130, 2.5, 'pink'),
               sc('mdworkflow', 46, 462, 250, 120, 1.5, 'green', '#FFF6CF'), sc('guideline', 322, 470, 244, 120, -3, 'yellow')] },
    R: { abs: [sc('pathway', 36, 44, 262, 140, -2, 'pink'), sc('agent', 322, 72, 244, 140, 3, 'blue'),
               { t: 'postit', x: 56, y: 420, w: 250, rot: -3, title: 'also in this section', text: 'Partner Hub · AI evaluation work · Discovery Days showcase · Optum data pipeline' },
               { t: 'small', x: 340, y: 446, w: 220, text: 'Every Optum screen here is a recreation with fictional data. It shows structure and decisions, not the real interface.' }] },
  },
  hands: {
    L: { abs: [sc('brailldle', 36, 160, 262, 130, -3, 'pink'), sc('balloon', 318, 150, 250, 160, 3, 'blue'),
               sc('fsae', 120, 470, 320, 130, 1.5, 'yellow', '#FFF6CF')] },
    R: { abs: [sc('solar', 36, 44, 262, 140, -2, 'green'), sc('orrery', 322, 70, 244, 160, 3, 'pink'),
               sc('henna', 56, 410, 290, 150, -1.5, 'blue', '#FFF6CF'),
               { t: 'postit', x: 376, y: 446, w: 190, rot: 4, title: 'also in this section', text: 'SHADE · Sustain-a-Buddy', sub: '(photos to come)' }] },
  },
  people: {
    L: { abs: [sc('failure', 30, 160, 330, 150, -1.5, 'yellow', '#FFF6CF'), sc('aidojo', 380, 176, 196, 110, 3, 'pink'),
               sc('pods', 54, 500, 232, 100, 2, 'green'), sc('podcast', 318, 486, 246, 100, -3, 'blue')] },
    R: { abs: [sc('stem', 56, 44, 280, 140, -2, 'yellow'), sc('papers', 66, 404, 300, 140, 2, 'green'),
               { t: 'note', x: 380, y: 110, w: 180, rot: 4, text: 'the work around the work' },
               { t: 'note', x: 380, y: 652, w: 190, rot: -2, text: "that's everything. say hi? →", to: '#/hi' }] },
  },
};

/* ------------------------------------------------------------------ case studies */

export type CaseStudy = { id: string; title: string; next: [string, string]; spreads: Spread[] };

const PINS_START: [string, string][] = [
  ['Day at a glance', 'APCs plan the night before or that morning. With the schedule, drive times and route side by side, they can picture the whole day, including the time between visits that goes to driving and fitting in breaks for food and the bathroom. That plan used to come together across several systems. Now it takes one look.'],
  ["What's changed since you last logged in", 'Canceled visits used to just fall off the schedule. Now changes show up with a status, and they can listen to them on the drive.'],
  ['Consider checking in', 'APCs no longer lose time finding out whether a visit was canceled. The open time can go to high-utilization members or open care gaps, often as desk work like calls and follow-ups.'],
  ['Patient panel', '"My schedule" keeps today in focus. "All members" covers the rest of their caseload, so prepping ahead or following up on a past visit happens in the same place.'],
  ['Patient card', 'APCs prioritize by visit type and risk, so those lead. Demographics, admit/discharge status, a safety flag, the care team and save-for-offline are one glance away.'],
  ['Smart actions', 'Opens a split screen, so the schedule stays in view while they prep one member.'],
];

export const DAILY_LENS_QUICK: [string, string][] = [
  ['Biggest design insight:', 'People use what they trust, and that trust builds slowly. APCs had learned to doubt their tools after outdated alerts, wrong drive times, and cancellations that never showed up. Now I start with two questions: why their trust broke, and what would earn it back?'],
  ['What I did:', 'Research, synthesis, prototyping, user feedback, iteration'],
  ['Who I designed with:', 'APCs on home visits, their managers, and the care teams around them'],
  ['Where it landed:', 'Phase one delivered, with the next phase on the roadmap'],
];

export const CASES: Record<string, CaseStudy> = {
  /* ---------------- APC Daily Lens (from "Daily Lens Case Study: Full Copy") */
  dailylens: {
    id: 'dailylens', title: 'APC Daily Lens', next: ['failure', 'Failure Panels'],
    spreads: [
      {
        L: { flow: [
          { t: 'mono', text: 'Healthcare · Optum' },
          { t: 'title', text: 'APC Daily Lens' },
          { t: 'hook', text: 'They had the data. Parsing through it was the challenge.' },
          { t: 'body', text: 'A lens that surfaces what APCs need, fast, so their focus stays on the patient.' },
          { t: 'bignum', value: '~$15M', label: 'efficiency savings to date', sub: 'internal figure' },
          { t: 'body', text: "Daily Lens takes on the filtering clinicians used to do themselves. One view pulls their day from 10+ systems: the schedule, what's changed, safety flags, and a short summary of each patient. After seeing it, APCs estimated it would give them back about 30 minutes of prep every day. We got there by spending our sprints with the people who'd use it, and building only what helped them right now. Here's how." },
        ] },
        R: { abs: [
          { t: 'scrap', x: 30, y: 40, w: 548, h: 250, rot: -1, tape: 'pink', sketch: 'dash', cap: REC },
          { t: 'card', x: 46, y: 372, w: 520, rot: 1, title: 'the quick version', rows: DAILY_LENS_QUICK },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: "1. What does an APC's day actually look like?" },
          { t: 'body', text: 'Advanced Practice Clinicians are busy, busy people. They are nurse practitioners and physician assistants who see patients in their homes, ==prep from the car==, and often finish documenting after hours. A typical day is packed: six visits on the schedule, and the goal is to finish four or five.' },
          { t: 'body', text: "When we interviewed them and observed them work, we saw how much patient data was thrown at them at once, and how they'd trained themselves to parse through it." },
          { t: 'note', text: '"Tons of tabs open at once, just for one patient visit." Hmm, scattered information everywhere. What are they looking for? What do they actually need, and when?' },
        ] },
        R: { abs: [
          { t: 'scrap', x: 40, y: 40, w: 320, h: 210, rot: -2, tape: 'yellow', sketch: 'car' },
          { t: 'note', x: 378, y: 52, w: 200, rot: 2, text: "Their real office is the driver's seat, laptop on the passenger seat, prepping between visits. How do we give them time back? Car → speakers → audio summaries? Test it." },
          { t: 'routine', x: 40, y: 372, w: 530, label: 'a prep routine, as they walked us through it', text: 'open EMR → jot notes → switch systems → jot notes → check HIE → jot notes → review labs → jot notes → plan next step → move to next member ↺ ×6' },
          { t: 'note', x: 40, y: 560, w: 520, rot: -1, text: 'tedious. Every platform sits in its own silo, so the APC becomes the bridge between them. Would summaries help? What do they need to know, and what do they already know?' },
        ] },
      },
      {
        L: { flowTop: 410, abs: [
          { t: 'postit', x: 40, y: 44, w: 300, rot: -3, title: 'observed workaround', text: 'One of them still took notes on paper. Others kept sticky notes, Word documents, and two monitors at home just to see everything at once. In Hindi there\'s a word for this: *jugaad*, a clever, makeshift fix built from whatever you have.' },
          { t: 'note', x: 356, y: 70, w: 220, rot: 3, text: 'Interesting… their workarounds could be our requirements. Paper notes → a printable schedule. Sticky notes → smart notes?' },
        ], flow: [
          { t: 'body', text: 'Watching them work, we saw that ==APCs had become the filter between scattered data and what they needed to know for the visit==. How might we relieve them of that role? How might we give them a lens that uncovers what they need?' },
        ] },
        R: { flow: [
          { t: 'q', text: '2. So what was the real problem?' },
          { t: 'body', text: 'They had the data. It lived in 10+ systems: the EMR, health information exchanges, labs, telehealth, a safety app and team chat. Their schedules kept changing, and canceled visits simply fell off the list. Piecing it all together took the energy they wanted to give their patients. They described it as =="juggling jello."== Every extra login, tab and re-entry added up to what they called "death by a thousand paper cuts."' },
          { t: 'body', text: 'We set out to take the mental load off, so APCs could work at the top of their license and ==spend more of their time on patient care.==' },
          { t: 'sketch', sketch: 'scale', h: 120, w: 200, note: 'We knew the pain going in. The hard part was what to show them, when, and how, and getting them to trust it. They wanted less work, but not at the cost of confidence.' },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: '3. How did we find it?' },
          { t: 'body', text: 'I led research, synthesis and prototyping in two-week design sprints. ==APCs were part of every step.== Each sprint had to end in a real improvement and a working prototype, and the team was driven to build it.' },
          { t: 'list', kind: 'stages', items: [
            ['Listen.', 'Day-in-the-life walkthroughs with three APCs, screen by screen'],
            ['Map.', 'Whiteboarding with APCs, a discovery call with their manager, and a service blueprint of the visit day'],
            ['Make.', 'Sketches, then prototypes, folding in ideas from an internal hackathon'],
            ['Test.', 'Concept reviews with an APC superuser and manager, live polls, and a partner-team review'],
          ] },
          { t: 'note', text: 'APCs were not shy with feedback. Great for us, but so many ideas! How do I become the lens for myself, lol? Five whys on each one. Is it another jugaad, or does it fix the actual issue?' },
        ] },
        R: { flow: [
          { t: 'body', text: 'We also asked them directly. In a live poll, every APC who answered said they spend ==1 to 2 hours each day prepping for a single day of visits.==' },
        ], abs: [
          { t: 'card', x: 40, y: 160, w: 290, rot: -2, title: 'live poll · what we asked', ordered: [
            'Rank where a dashboard would help you most: working outside the home office, top-of-license work, mental load, fewer screens, or prep time.',
            "How much time do you spend prepping for a day's visits, at home and in the car?",
            'If this saved you time, how much prep time would it save?'] },
          { t: 'postit', x: 350, y: 160, w: 210, rot: 3, title: 'scheduling', text: 'No visibility into cancellations. Drive times were off.' },
          { t: 'postit', x: 350, y: 326, w: 210, rot: -2, bg: '#FFD3E2', title: 'data overload', text: '"Tons of tabs open at once just for one patient visit."' },
          { t: 'postit', x: 60, y: 540, w: 220, rot: 2, bg: '#D3EBDB', title: 'communication', text: 'Updates scattered across chats, calls and the EMR.' },
          { t: 'postit', x: 316, y: 520, w: 230, rot: -3, bg: '#CFE0F5', title: 'safety', text: 'Know before you go: is this visit safe?' },
        ] },
      },
      {
        L: { flow: [
          { t: 'note', text: 'The thread through all four: they had to recheck everything they were shown. No wonder trust came slowly. So everything we show has to hold up. Summaries link to their sources, the map stays current, and the filtered data is good every single time.' },
          { t: 'body', text: "The four themes reinforced what we'd seen: filter better, and show everything they need so nothing has to be rechecked." },
          { t: 'q', text: '4. What did we design?' },
          { t: 'body', text: "==Daily Lens takes on the filtering, so APCs don't have to.== It brings their whole day into one place with only what matters for the visit, shown plainly enough that they can trust it without rechecking." },
          { t: 'small', text: "Daily Lens is an internal tool. The screens here are recreations made for this portfolio, with fictional patient data. They show the product's structure and design decisions, not its actual interface." },
        ] },
        R: { flowTop: 380, abs: [
          { t: 'scrap', x: 30, y: 40, w: 548, h: 270, rot: -1, tape: 'pink', sketch: 'dash', pins: true, cap: 'The start view, recreated. The numbers match the notes.' },
        ], flow: [
          { t: 'list', kind: 'pins', start: 1, items: PINS_START.slice(0, 2) },
        ] },
      },
      {
        L: { flow: [
          { t: 'mono', text: 'the start view, continued' },
          { t: 'list', kind: 'pins', start: 3, items: PINS_START.slice(2) },
        ] },
        R: { flowTop: 330, abs: [
          { t: 'scrap', x: 30, y: 40, w: 548, h: 210, rot: 1, tape: 'blue', sketch: 'split', cap: 'Smart actions open a split screen. Recreated.' },
        ], flow: [
          { t: 'list', kind: 'pins', start: 7, items: [
            ['Member overview', 'An AI summary of conditions, labs and social history, a link back to the EMR, and an audio summary to play in transit (the car idea, tested and kept). Clearly labeled as AI-generated.'],
            ['Visit objectives and smart notes', 'Suggested reasons for the visit, and notes they can add in one tap, plus their own.'],
            ['Feedback', 'APCs rate the suggestions, so the AI gets better with use and they keep the final say.'],
          ] },
          { t: 'note', text: "Again, APCs don't trust easy. AI suggests, the clinician decides.", rot: 1 },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: 'Off the laptop' },
          { t: 'body', text: 'Some APCs would rather use their phones in the field, and connections drop. A mobile proof of concept keeps ==the next visit and everything it needs in one hand.==' },
          { t: 'body', text: "For no-signal days, or APCs who prefer paper, there's a printable schedule with the fields they asked for: time, name and pronouns, address, visit type, phone, visit status and space for notes. It's marked confidential because it carries personal information." },
          { t: 'sketch', sketch: 'phone', h: 140 },
          { t: 'note', text: "We're asking them to trust us over their own paper notes, so give them something to hold onto. And every visit can be saved for offline before they leave." },
        ] },
        R: { flow: [
          { t: 'body', text: 'Getting here took several rounds. We proposed ideas to APCs, balanced simple onboarding with bolder features, and worked through pitches with tech and business partners to keep user needs first while staying feasible.' },
          { t: 'q', text: '5. What changed once they used it?' },
        ], abs: [
          { t: 'log', x: 40, y: 300, w: 260, rot: -2, title: 'safety', tried: 'shading unsafe zones on the map.', who: 'An APC superuser:', said: "already knows this for existing members. It only helps if it's real-time and accurate.",
            so: 'put safety status on the patient card as a clear flag, and kept the map layer optional while we confirmed the data could be trusted.' },
          { t: 'log', x: 318, y: 330, w: 250, rot: 2, bg: '#FFF6CF', title: 'side sheet', tried: 'a side sheet for member details.', who: 'APCs:', said: 'work from laptops in their cars and juggle several things at once.',
            so: 'built a split screen that keeps the schedule visible, with expandable sections instead of tabs.' },
        ] },
      },
      {
        L: { abs: [
          { t: 'log', x: 36, y: 44, w: 260, rot: -2, bg: '#FFF6CF', title: 'top of the page', tried: 'separate schedule, map and action widgets up top.', who: 'Their manager:', said: 'keep the top for summaries, so APCs can read the shape of their day before they act.',
            so: 'merged schedule and map into Day at a Glance, added a count of each visit type, and moved every action onto the patient cards.' },
          { t: 'log', x: 316, y: 70, w: 256, rot: 2, title: 'admit/discharge', tried: 'a tracker showing every step after a hospital stay.', who: 'An APC superuser:', said: 'the steps were confusing. She just needed to know if action was needed.',
            so: 'cut it down to "on track" or "follow-up needed," and moved the full timeline out of the MVP.' },
          { t: 'note', x: 46, y: 480, w: 520, rot: -1, text: 'Hmm, reframe. The map layer still had value: the area, and whether there were safe times to visit. She knows that for her existing members, but what about new ones? Give them the clear flag they asked for, and keep the map as an option they can grow into. Seven ideas moved to the roadmap. Hard to let go! But trust builds slowly.' },
        ] },
        R: { flow: [
          { t: 'q', text: 'The hardest feedback was about AI' },
          { t: 'body', text: "They'd heard plenty of promises about AI and innovation without seeing results. They were over it. When they worked through our prototype, fancy words didn't land. They wanted to know, upfront and straightforward, exactly how this would help them. So that's how we designed it." },
          { t: 'body', text: 'It paid off. In our poll, APCs expected the dashboard alone to save 0 to 15 minutes of prep. After we showed them smart notes and suggested tasks in plain terms, they doubled the estimated saved time to ==about 30 minutes a day.==' },
          { t: 'note', text: "Risky move with the AI summary. So I reframed it: no AI pitch, just what it does for them in plain words and how many minutes it saves. Label it clearly and let them flag what's wrong. They slowly warmed up because their feedback brought results." },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: '6. Did it work?' },
          { t: 'nums', items: [
            ['~$15M', 'efficiency savings to date (internal figure)'],
            ['~30 min', "of prep saved a day, an APC superuser's estimate for smart notes and tasks"],
            ['Phase one', 'delivered, with the next phase on the roadmap'],
          ] },
          { t: 'body', text: 'I told the story to leadership through executive storytelling, and presented it as a case study at an internal UX research showcase.' },
          { t: 'small', text: '**Next on the roadmap:** a mobile app built out from the proof of concept · smart notes connected to the EMR · care team messaging · suggestions for nearby members when a visit cancels · a resizable split screen' },
          { t: 'note', text: "Continue: analytics and feedback from real use. Which parts do they lean on, and what's still missing?" },
        ] },
        R: { flow: [
          { t: 'q', text: '7. What did this teach me?' },
          { t: 'body', text: 'On Daily Lens, I learned to be a lens myself. APCs gave us more ideas than we could ever build, and my job became finding the need under each one. Was it another jugaad, or the actual issue? Sometimes the answer was to build exactly what they asked for. ==Sometimes it was to reframe==, like keeping the safety map as an option until the data earned their trust.' },
          { t: 'body', text: 'It also reinforced how I think about trust. These were experts who had learned to double-check their tools, and a feature only helps if they believe it.' },
          { t: 'body', text: 'I grew outside the screens too: pitching to tech and business partners, deciding what stayed out of the MVP, and telling the story to leadership.' },
          { t: 'body', text: "What I carry into every project: go where the work happens, even if that's the driver's seat, and keep asking why until I find the problem behind the problem." },
        ] },
      },
    ],
  },

  /* ---------------- Brailler repair */
  brailler: {
    id: 'brailler', title: 'Brailler repair', next: ['empower', 'Empower'],
    spreads: [
      {
        L: { flow: [
          { t: 'mono', text: 'Accessibility · Perkins School for the Blind' },
          { t: 'title', text: 'Brailler repair' },
          { t: 'hook', text: 'We set out to help the people typing on braillers. The people we needed were the ones fixing them.' },
          { t: 'body', text: 'A Brailler is a typewriter for braille. When one breaks, it waits for a technician and a part. We talked with 11 technicians around the world, and what they told us changed the brief.' },
          { t: 'card', title: 'the quick version', rows: [
            ['My role:', '[[your role and team]]'],
            ['Who I designed with:', '11 Brailler technicians, worldwide'],
            ['The reframe:', 'the real problem was the supply chain, and weeks-long waits for parts'],
            ['Where it landed:', '[[what you made, and what happened next]]']] },
        ] },
        R: { abs: [
          { t: 'scrap', x: 40, y: 44, w: 520, h: 300, rot: -1.5, tape: 'green', bg: '#FFF6CF', sketch: 'brailler', cap: '[[photo or sketch of the Brailler, or of a repair]]' },
          { t: 'note', x: 60, y: 480, w: 480, rot: -1, text: 'Who actually touches a broken Brailler? Start there.' },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: 'So what was the real problem?' },
          { t: 'body', text: 'We started with the people typing on braillers. Then we followed a broken one, and the brief moved to the technicians repairing them.' },
          { t: 'body', text: 'They knew how to fix them. What held them back was ==the supply chain, and weeks-long waits for parts.==' },
          { t: 'body', text: 'So the goal changed. It became making cleaning accessible for the people who use braillers, wherever the parts are.' },
          { t: 'note', text: "go where the work happens, even when that's a repair bench on the other side of the world" },
        ] },
        R: { flow: [
          { t: 'q', text: 'What did we make?' },
          { t: 'todo', text: 'what you designed, how you tested it with technicians, one or two visuals' },
          { t: 'q', text: 'What did this teach me?' },
          { t: 'todo', text: 'a few sentences in your words' },
        ] },
      },
    ],
  },

  /* ---------------- Empower */
  empower: {
    id: 'empower', title: 'Empower', next: ['pawfect', 'Pawfect Match'],
    spreads: [
      {
        L: { flow: [
          { t: 'mono', text: 'Health data · Olin SCOPE · Microsoft Research' },
          { t: 'title', text: 'Empower' },
          { t: 'hook', text: 'A consent framework for health data, co-designed with the people it belongs to.' },
          { t: 'body', text: "We worked with Microsoft Research's NERD team (Project Resolve) and Olin's SCOPE team on a consent framework for the flok Health community: people managing rare metabolic conditions. The goal was simple to say and hard to design: they stay in control of their own health data." },
          { t: 'card', title: 'the quick version', rows: [
            ['My role:', '[[your role and team]]'],
            ['Who I designed with:', 'people managing rare metabolic conditions'],
            ['How:', 'co-design with real users'],
            ['Where it landed:', "tested with real users, who responded positively. Whether flok adopted it isn't confirmed, so I don't claim it."]] },
        ] },
        R: { abs: [
          { t: 'scrap', x: 40, y: 44, w: 520, h: 320, rot: 1.5, tape: 'green', sketch: 'consent', cap: '[[screens from the poster]]' },
          { t: 'note', x: 60, y: 500, w: 480, rot: -1, text: 'Agency over your own data. Same thread as everything else I make.' },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: 'What did the people we designed with need?' },
          { t: 'todo', text: 'what you heard in co-design: their words, what surprised you, the reframe' },
          { t: 'q', text: 'What did we design?' },
          { t: 'todo', text: 'the framework, a screen or two, and why each piece exists' },
        ] },
        R: { flow: [
          { t: 'q', text: 'What did this teach me?' },
          { t: 'todo', text: 'a few sentences in your words' },
          { t: 'small', text: 'Source: *Empower: A Consent Framework for Health Data* (Olin College).' },
        ] },
      },
    ],
  },

  /* ---------------- Pawfect Match */
  pawfect: {
    id: 'pawfect', title: 'Pawfect Match', next: ['dailylens', 'APC Daily Lens'],
    spreads: [
      {
        L: { flow: [
          { t: 'mono', text: 'Speculative design · AI · 5 to 10 years out' },
          { t: 'title', text: 'Pawfect Match' },
          { t: 'hook', text: '[[the surprising reframe, in one line]]' },
          { t: 'body', text: "A speculative concept for AI-assisted animal adoption, set 5 to 10 years ahead. It never shipped, and it wasn't meant to. Its value is in what the research taught us." },
          { t: 'card', title: 'the quick version', rows: [
            ['My role:', '[[your role]]'],
            ['How:', 'user research and a Figma prototype'],
            ['The reframe:', '[[what changed once you talked to people]]'],
            ['Where it landed:', 'insights and a prototype, no shipped impact']] },
        ] },
        R: { abs: [
          { t: 'scrap', x: 40, y: 44, w: 520, h: 320, rot: -1, tape: 'pink', sketch: 'pet', cap: '[[prototype screens]]' },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: 'Who did we talk to, and what did we hear?' },
          { t: 'todo', text: 'research and insights, in your words' },
          { t: 'q', text: 'What did we design?' },
          { t: 'todo', text: 'the concept and a few screens' },
        ] },
        R: { flow: [
          { t: 'q', text: 'What did this teach me?' },
          { t: 'todo', text: 'a few sentences in your words' },
        ] },
      },
    ],
  },

  /* ---------------- Failure Panels */
  failure: {
    id: 'failure', title: 'Failure Panels', next: ['brailler', 'Brailler repair'],
    spreads: [
      {
        L: { flow: [
          { t: 'mono', text: 'Culture · Optum product experience design' },
          { t: 'title', text: 'Failure Panels' },
          { t: 'hook', text: 'Designers telling each other about the time it went wrong, on purpose, in front of everyone.' },
          { t: 'body', text: 'I started Failure Panels: fireside-chat panels on failure, learning and psychological safety. People asked for a much longer session and called it one for the books.' },
          { t: 'card', title: 'the quick version', rows: [
            ['My role:', 'I started it and shaped the format'],
            ['Who it was for:', 'the designers I work with'],
            ['Where it landed:', 'strong feedback, and requests for more time']] },
        ] },
        R: { abs: [
          { t: 'scrap', x: 40, y: 44, w: 520, h: 300, rot: 1, tape: 'yellow', bg: '#FFF6CF', sketch: 'panel', cap: '[[a photo or sketch from a session, names blurred]]' },
          { t: 'note', x: 60, y: 480, w: 480, rot: -1, text: "If we can't talk about failing, we can't learn from it. Safety first, then the stories." },
        ] },
      },
      {
        L: { flow: [
          { t: 'q', text: 'How did we make it safe to talk about failing?' },
          { t: 'list', kind: 'stages', items: [
            ['Plan.', 'An internal planning session to set the format and the psychological safety rules'],
            ['Prepare.', 'An interview protocol, then a soft narrative guide: the context, noticing the failure, acknowledging it, the response, the learning'],
            ['Warm up.', "A pre-session, so panelists don't start cold"],
            ['Run it.', 'Three or four panelists who bounce off each other, with a moderator moving the story along'],
            ['Protect it.', 'Teams Q&A screened or rephrased, so questions land as curious, not critical'],
          ] },
        ] },
        R: { flow: [
          { t: 'q', text: 'What did this teach me?' },
          { t: 'todo', text: 'a few sentences in your words' },
          { t: 'small', text: 'Feedback is shown without names. Quotes only with permission.' },
        ] },
      },
    ],
  },
};

/* ------------------------------------------------------------------ about + say hi */

export const ABOUT: Spread = {
  L: { flow: [
    { t: 'mono', text: 'About' },
    { t: 'title', text: "Hi, I'm Vaani." },
    { t: 'body', text: "I'm a product designer at Optum, working on tools for clinicians. Before that I studied mechanical engineering at Olin. I've designed hardware and software, and I think of product design as one thing: user-centered, collaborative design, for physical or digital products." },
    { t: 'body', text: "My curiosity about people is both my personality and my research method. In conversation I'm the appreciator: I ask the extra why and love watching people uncover what's already in their minds. In the field I watch how people phrase problems, how their faces and voices shift, and how they actually work. The edge cases I missed only show up when I'm out with users." },
    { t: 'body', text: "I'm looking for a team where I own and direct design, and spend real time with the people I design for." },
  ] },
  R: { flow: [
    { t: 'q', text: 'Beyond the brief' },
    { t: 'list', kind: 'beyond', items: [
      ['Failure Panels.', 'I started them, so designers could talk about failing out loud.'],
      ['AI Dojo office hours.', 'One of the first of 30 designers on my team to finish our AI course.'],
      ['Mentorship pods and the *Find Your Voice* podcast,', 'which I lead.'],
      ['AI agents', 'that speed up design work, recognized by leadership. I use AI to get more time with humans.'],
    ] },
    { t: 'q', text: 'Off the clock' },
    { t: 'body', text: "I plan themed events for family and friends: my parents' Vegas elopement for their 25th anniversary, a heist party with clues that unlock a treasure chest, and a 21st where guests dressed as their drinks. I learn from movies and books, and dancing is pure joy." },
  ] },
};

export const HI: Spread = {
  L: { flow: [
    { t: 'mono', text: 'Say hi' },
    { t: 'title', text: "Let's talk." },
    { t: 'body', text: "If your team wants a designer who goes where the work happens and keeps asking why, I'd love to hear from you.", lg: true },
    { t: 'contact', items: [['email', '[[your email]]'], ['linkedin', '[[your LinkedIn URL]]'], ['résumé', '[[link to your résumé PDF]]']] },
  ] },
  R: { abs: [
    { t: 'postit', x: 90, y: 120, w: 400, rot: -2, title: 'p.s.', text: 'Every screen from Optum on this site is a recreation with fictional data. Ask me about the real thing in person.' },
    { t: 'note', x: 100, y: 420, w: 420, rot: -1, text: 'thanks for reading all the way to the back of the notebook.' },
  ] },
};
