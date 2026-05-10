// ── DANA'S SCHOOL ARC ─────────────────────────────────────────────────────
// Tuskawilla Middle School — Winter Springs, FL
// Dana becomes principal in Year 2 Q4 after Principal Hartwell retires
// following his mother's death in the Longwood Care Center generator failure

export const SCHOOL_ARC_EVENTS = [

  // ── YEAR 2 Q3 — Hartwell takes leave ─────────────────────────────────
  {
    id: 'hartwell_leave',
    year: 2, quarter: 3,
    type: 'local',
    headline: 'Tuskawilla Middle principal takes emergency family leave — vice principal Henderson assuming interim duties',
    body: [
      'Principal Robert Hartwell of Tuskawilla Middle School has taken emergency family leave following the death of his mother at the Longwood Care Center last week. The Seminole County School District confirmed that Vice Principal Dana Henderson will assume interim administrative responsibilities.',
      'Hartwell, 61, has served as principal for 14 years. District spokesperson Angela Torres described the transition as temporary pending Hartwell\'s return.',
      'Dana Henderson has served as vice principal at Tuskawilla for six years. Her colleagues describe her as exceptionally capable. The school serves approximately 2,100 students.'
    ],
    isReal: false,
    familyEffects: { danaStress: 12, familyStress: 5 },
    pressureEffects: {},
    situationUpdate: {
      dana: 'Running the school while Hartwell is on leave — nobody has said when he\'s coming back.',
    },
  },

  // ── YEAR 2 Q4 — Dana becomes principal ───────────────────────────────
  {
    id: 'hartwell_retires',
    year: 2, quarter: 4,
    type: 'local',
    headline: 'Principal Hartwell announces retirement — Dana Henderson named permanent principal of Tuskawilla Middle',
    body: [
      'Robert Hartwell has announced his retirement from the Seminole County School District, effective immediately. In a brief statement, he cited personal circumstances and expressed gratitude for 14 years serving the Tuskawilla community.',
      'The district has named Dana Henderson, 44, as permanent principal. She is the school\'s third principal in five years. Her salary increases from $72,000 to $88,000 annually.',
      'Henderson will inherit a school with $2.1M in deferred maintenance, 8 unfilled teacher vacancies, and a district budget facing a projected $47M shortfall next fiscal year. The district board expressed full confidence in her leadership.'
    ],
    isReal: false,
    familyEffects: { danaJobSecurity: -5, danaStress: 15, familyStress: 6 },
    pressureEffects: { governanceShift: 2 },
    budgetEffect: { danaIncome: 1333 }, // ~$16K annual raise / 12
    situationUpdate: {
      dana: 'Now principal. Inherited $2.1M in deferred maintenance and 8 teacher vacancies. The raise is real. So is everything else.',
    },
  },

  // ── YEAR 3 Q1 — Bus routes cut ───────────────────────────────────────
  {
    id: 'bus_routes_cut',
    year: 3, quarter: 1,
    type: 'local',
    headline: 'Seminole County cuts 38% of school bus routes — fuel costs cited, 4,200 students lose transportation',
    body: [
      'The Seminole County School District has eliminated 38% of its bus routes effective immediately, citing diesel fuel costs that have more than doubled since 2024. The cuts affect approximately 4,200 students across the district.',
      'At Tuskawilla Middle School, 31% of students — approximately 650 children — have lost bus service. The district has encouraged families to arrange alternative transportation. No alternative transportation assistance has been offered.',
      'Principal Dana Henderson sent a letter to affected families this week. She has not yet told her staff what percentage of those 650 students she expects to simply stop coming.'
    ],
    isReal: false,
    familyEffects: { danaStress: 18, familyStress: 8 },
    pressureEffects: { governanceShift: 4, resourceScarcity: 2 },
    schoolEffect: { attendanceDecline: 15, teacherMorale: -10 },
    situationUpdate: {
      dana: '650 students lost bus service. She doesn\'t know yet how many will just stop coming.',
    },
  },

  // ── YEAR 3 Q2 — Bathroom failure ─────────────────────────────────────
  {
    id: 'bathroom_failure',
    year: 3, quarter: 2,
    type: 'local',
    headline: 'Tuskawilla Middle School sewage failure — 3 of 4 bathroom clusters closed, district defers repair',
    body: [
      'Three of four bathroom clusters at Tuskawilla Middle School have been closed following a sewage lift station failure connected to the county\'s infrastructure stress. The district maintenance office has placed the repair on a deferred list citing budget constraints. No repair date has been provided.',
      'The school\'s 2,100 students and 78 staff members are sharing one accessible restroom near the main office. Principal Henderson has implemented a bathroom schedule and deployed portable hand-washing stations funded from her discretionary budget.',
      'The Seminole County Health Department was notified. An inspector visited, noted the conditions, and indicated that a follow-up inspection would occur within 90 days.',
      'Dana Henderson filed her third facilities emergency request this quarter. She has been told the district is aware of the situation.'
    ],
    isReal: false,
    familyEffects: { danaStress: 22, familyStress: 10 },
    pressureEffects: { resourceScarcity: 5, governanceShift: 3 },
    schoolEffect: { sanitationCrisis: true, teacherMorale: -15, attendanceDecline: 8 },
    situationUpdate: {
      dana: 'One bathroom. 2,100 students. The district is "aware of the situation."',
    },
  },

  // ── YEAR 3 Q3 — Food and illness ─────────────────────────────────────
  {
    id: 'food_illness_crisis',
    year: 3, quarter: 3,
    type: 'local',
    headline: 'Illness outbreak at Tuskawilla Middle — attendance at 67%, health officials investigating',
    body: [
      'An upper respiratory illness has spread through Tuskawilla Middle School, driving attendance to 67% and prompting a Seminole County Health Department investigation. Officials are examining whether the school\'s sanitation conditions — including the ongoing bathroom facility shortage — contributed to transmission rates.',
      'The school\'s free breakfast program is operating three days per week due to budget constraints. Principal Henderson has documented that approximately 340 students are showing indicators of food insecurity including fatigue, difficulty concentrating, and what staff describe as behavioral changes consistent with hunger.',
      'The east wing HVAC system failed in August and has not been repaired. Afternoon temperatures in those classrooms reached 93 degrees on Tuesday. Henderson relocated those classes to the library and cafeteria, which together hold approximately 180 students. The displaced classrooms hold 340.',
      'Seven teachers have resigned since the start of the school year. Three more have submitted letters of intent. Dana Henderson has covered classes herself eleven times in the past six weeks.'
    ],
    isReal: false,
    familyEffects: { danaStress: 28, familyStress: 14, danaJobSecurity: -8 },
    pressureEffects: { governanceShift: 5, resourceScarcity: 3 },
    schoolEffect: { illnessOutbreak: true, teacherMorale: -25, attendanceDecline: 20 },
    situationUpdate: {
      dana: 'Covered classes 11 times this month. 7 teachers gone. Attendance at 67%. She arrives at 6:15am.',
    },
  },

  // ── YEAR 3 Q4 — The closure decision ─────────────────────────────────
  {
    id: 'closure_decision',
    year: 3, quarter: 4,
    type: 'decision_trigger',
    headline: 'Dana faces the school closure question — conditions at Tuskawilla have crossed a threshold',
    isReal: false,
    familyEffects: { danaStress: 15, familyStress: 8 },
    pressureEffects: {},
    schoolEffect: { closureDecisionRequired: true },
    situationUpdate: {
      dana: 'She knows what a responsible person does here. She also knows what happens to the kids if she does it.',
    },
  },

  // ── YEAR 4 Q1 — Teacher exodus ────────────────────────────────────────
  {
    id: 'teacher_exodus',
    year: 4, quarter: 1,
    type: 'local',
    headline: 'Tuskawilla Middle teacher vacancy rate hits 31% — union calls conditions "unsafe and unacceptable"',
    body: [
      'The Seminole County Teachers Association has formally declared conditions at Tuskawilla Middle School unsafe and called for district intervention. Teacher vacancy rates at the school have reached 31% — 25 of 80 positions unfilled, with substitute coverage failing to materialize for 8 of those positions on any given day.',
      'The union\'s formal complaint cites: inadequate bathroom facilities, unrepaired HVAC in two wings, food service running below nutritional minimums, and what the complaint describes as "an administrative leadership being asked to manage a public health crisis with a school budget."',
      'Principal Henderson did not comment for this article. Her assistant said she was covering a sixth grade science class.',
    ],
    isReal: false,
    familyEffects: { danaStress: 25, familyStress: 12, danaJobSecurity: -12 },
    pressureEffects: { governanceShift: 6 },
    schoolEffect: { teacherMorale: -30, attendanceDecline: 10 },
    situationUpdate: {
      dana: '25 vacancies. Covering classes herself again. The union filed a complaint about conditions she\'s been reporting for 18 months.',
    },
  },

  // ── YEAR 4 Q3 — Dana's breaking point ────────────────────────────────
  {
    id: 'dana_breaking_point',
    year: 4, quarter: 3,
    type: 'local',
    headline: 'Tuskawilla principal goes public — describes school conditions in letter to Orlando Sentinel',
    body: [
      'In an open letter to the Orlando Sentinel, Tuskawilla Middle School principal Dana Henderson described in detail the conditions her students and staff are enduring: one working bathroom for 2,100 students, classrooms operating without air conditioning in 90-degree heat, a breakfast program running three days per week, and 25 unfilled teaching positions.',
      '"I have filed 23 facilities emergency requests in 18 months," Henderson wrote. "I have been told the district is aware. I am telling you now so that you are aware."',
      'The letter has been shared widely on social media. The Seminole County School District released a statement saying they take facilities concerns seriously and are working to address them within budget constraints.',
      'Henderson\'s employment status with the district is described by sources as "under review."'
    ],
    isReal: false,
    familyEffects: { danaStress: 20, familyStress: 15, danaJobSecurity: -25 },
    pressureEffects: { governanceShift: 5 },
    schoolEffect: { publicized: true },
    situationUpdate: {
      dana: 'She sent the letter. Her employment is under review. She says she would do it again.',
    },
  },
];

// ── SCHOOL CLOSURE DECISION OPTIONS ──────────────────────────────────────
export const SCHOOL_CLOSURE_OPTIONS = {
  keep_open: {
    title: 'Keep the school open — document everything',
    detail: 'Continue operating under conditions you know are harmful. File every request in writing. When a child gets seriously ill — and one will — the documentation is your defense. 2,100 students keep their meals, their supervision, their one stable place. You keep your job. You carry this.',
    moral: 'gray',
    effects: { danaStress: 15, danaJobSecurity: 5, familyStress: 8 },
    chronicle: 'Dana chose to keep the school open. She files a written report every week. She arrives at 6:15am.',
  },
  recommend_closure: {
    title: 'Recommend closure — force the district\'s hand',
    detail: 'Submit a formal recommendation to close the school for health and safety reasons. The district will resist. The children lose their meals and their structure. The district is forced to act or be responsible for not acting. Your career in Seminole County is likely over. The right thing and the practical thing are not the same thing here.',
    moral: 'good',
    effects: { danaStress: -10, danaJobSecurity: -30, familyStress: 10 },
    chronicle: 'Dana recommended closure. The district rejected it. She submitted the recommendation in writing anyway.',
  },
  go_public: {
    title: 'Go public — talk to the Sentinel',
    detail: 'Call the Orlando Sentinel. Let a reporter see the bathroom. The cafeteria on a short-ration day. This ends your career in Seminole County. It may force action. It may not. You will know you told the truth when it mattered.',
    moral: 'dark',
    effects: { danaStress: -5, danaJobSecurity: -40, familyStress: 20, stabilityScore: 30 },
    chronicle: 'Dana called the Sentinel. A reporter came on a Tuesday. The story ran Thursday.',
  },
};

// Get current school situation label based on arc progress
export function getSchoolSituation(state) {
  const eventsSeenIds = state.schoolEventsSeeen || [];
  if (eventsSeenIds.includes('dana_breaking_point')) return 'Under district review after going public';
  if (eventsSeenIds.includes('teacher_exodus'))      return 'Managing 31% teacher vacancy — covering classes herself';
  if (eventsSeenIds.includes('food_illness_crisis'))  return 'Illness outbreak, 93° classrooms, 7 teachers resigned';
  if (eventsSeenIds.includes('bathroom_failure'))     return 'One bathroom for 2,100 students — district defers repair';
  if (eventsSeenIds.includes('bus_routes_cut'))       return '650 students lost bus service this quarter';
  if (eventsSeenIds.includes('hartwell_retires'))     return 'New principal — inheriting deferred maintenance and vacancies';
  if (eventsSeenIds.includes('hartwell_leave'))       return 'Interim duties while Hartwell is on leave';
  return 'Vice Principal — managing the day-to-day';
}

// Get arc events due this turn
export function getSchoolArcEvents(year, quarter, state) {
  const seen = state.schoolEventsSeen || [];
  return SCHOOL_ARC_EVENTS.filter(e =>
    e.year === year &&
    e.quarter === quarter &&
    !seen.includes(e.id)
  );
}
