/* ============================================================
   CHECKRIDE CASES: ALL QUESTIONS LIVE IN THIS FILE

   HOW TO EDIT
   - Change only the words between "quotation marks".
   - Keep every comma, bracket and quote where it is.
   - Keep each question (q) and learn line to 15 words or fewer.
   - Never change an "id". Your saved progress is tied to it.

   EACH FACT HAS
     id     short permanent name
     acs    the ACS code it covers (FAA-S-ACS-6C)
     weak   true = shows up more often
     name   two or three words shown on the progress board
     learn  the fact in one line, shown if your first guess is wrong
     src    official source, shown small after you answer
     watch  optional note about a coming rule change
     items  different ways of asking the same fact

   ITEM TYPES
     pic     tap the picture        (level 1, recognize)
     sort    fling cards into bins  (level 1, recognize)
     build   put tiles in order     (level 1 for a chunk, 2 for whole)
     dial    turn the knob          (level 2, recall)
     gonogo  swipe go or no-go      (level 3, use it)
     oral    answer the examiner    (level 4, say it out loud)

   CHANGING NUMBERS
     A gonogo with "nums" puts a new random number in place of {n}
     each time: go: [lowest, highest] and nogo: [lowest, highest].

   CASES are at the bottom of this file, with their own notes.

   Every fact below was read in its official source on 2026-12-29.
   eCFR text was current as of 2026-12-23.
   ============================================================ */

window.CONTENT = {
  checked: "2026-12-29",

  /* The very first round is hand-picked. The examiner question is last. */
  firstFlight: ["xpdr-dial", "arrow-b1", "xpdr-no", "arrow-reg", "inop-sort", "inop-oral1"],

  facts: [

    /* ---------- INSPECTIONS ---------- */
    {
      id: "xpdr", name: "Transponder", acs: "PA.I.B.K1b", weak: true,
      learn: "The transponder must be tested every 24 calendar months.",
      src: "14 CFR 91.413(a)",
      items: [
        { id: "xpdr-pic", type: "pic", picture: "panel", target: "xpdr",
          q: "VFR or IFR, this one needs a test every 24 calendar months.",
          why: "That box is the transponder: tested every 24 calendar months." },
        { id: "xpdr-dial", type: "dial", values: [3, 6, 12, 18, 24, 30, 36, 48], answer: 24, unit: "calendar months",
          q: "How long is a transponder test good for?",
          why: "24 calendar months, or you may not use the transponder." },
        { id: "xpdr-no", type: "gonogo", nums: { go: [13, 23], nogo: [26, 36] },
          q: "Transponder tested {n} months ago. You'll need to use it today.",
          why: "A transponder test is good for 24 calendar months." },
        { id: "xpdr-go", type: "gonogo", answer: "go",
          q: "VFR trip. Transponder tested 20 months ago. Everything else is current.",
          why: "20 is inside the 24 calendar month limit." },
        { id: "xpdr-oral1", type: "oral",
          q: "How often must your transponder be tested, and does that apply to VFR?",
          a: "Every 24 calendar months. Yes, it applies to VFR too. The rule is about using the transponder, not about flying IFR." },
        { id: "xpdr-oral2", type: "oral",
          q: "Show me your transponder is legal to use today.",
          a: "I'd find the transponder test entry in the maintenance records and check it is within the last 24 calendar months." }
      ]
    },
    {
      id: "altim", name: "Altimeter test", acs: "PA.I.B.K1b", weak: true,
      learn: "IFR needs the altimeter and static system tested every 24 calendar months.",
      src: "14 CFR 91.411(a)",
      items: [
        { id: "altim-pic", type: "pic", picture: "panel", target: "alt",
          q: "IFR only: which instrument gets tested every 24 calendar months?",
          why: "The altimeter and static system are tested together for IFR." },
        { id: "altim-dial", type: "dial", values: [6, 12, 18, 24, 30, 36, 48, 60], answer: 24, unit: "calendar months",
          q: "For IFR, how long is the altimeter and static test good for?",
          why: "24 calendar months, for IFR in controlled airspace." },
        { id: "altim-go", type: "gonogo", answer: "go",
          q: "Day VFR. The altimeter and static test just expired. Everything else is current.",
          why: "91.411 applies to IFR in controlled airspace, not VFR." },
        { id: "altim-no", type: "gonogo", nums: { go: [13, 23], nogo: [26, 36] },
          q: "IFR in controlled airspace. Altimeter and static system last tested {n} months ago.",
          why: "IFR there needs that test within 24 calendar months." },
        { id: "altim-oral1", type: "oral",
          q: "Your static system test expired last month. Can you still fly VFR?",
          a: "Yes, as far as that test goes. 91.411 requires it for IFR in controlled airspace. I'd still check the transponder test, because that one applies to VFR too." },
        { id: "altim-oral2", type: "oral",
          q: "What does 91.411 require, and when?",
          a: "Each static system, altimeter, and automatic altitude reporting system tested within 24 calendar months. It is required to fly IFR in controlled airspace." }
      ]
    },
    {
      id: "annual", name: "Annual", acs: "PA.I.B.K1b", weak: true,
      learn: "An annual is good for 12 calendar months.",
      src: "14 CFR 91.409(a); PHAK Ch. 9",
      watch: "91.409 was reworded effective January 11, 2027. The 12 calendar month limit did not change.",
      items: [
        { id: "annual-log", type: "pic", picture: "log", target: "a",
          today: "JUNE 10, 2027",
          rows: [["a", "Annual", "Apr 2026"], ["b", "ELT inspection", "Aug 2026"], ["c", "Transponder test", "Sep 2025"]],
          q: "One inspection is overdue. Tap it.",
          why: "April 2026 is more than 12 calendar months ago." },
        { id: "annual-dial", type: "dial", values: [3, 6, 9, 12, 18, 24, 30, 36], answer: 12, unit: "calendar months",
          q: "How long is an annual inspection good for?",
          why: "12 calendar months, through the last day of that month." },
        { id: "annual-go", type: "gonogo", answer: "go",
          q: "Annual signed off March 3 last year. Today is March 30.",
          why: "Calendar months run to month's end: good through March 31." },
        { id: "annual-no", type: "gonogo", nums: { go: [7, 11], nogo: [14, 20] },
          q: "Annual was {n} months ago. The airplane runs great.",
          why: "Running great doesn't matter. The limit is 12 calendar months." },
        { id: "annual-oral1", type: "oral",
          q: "Your annual was done March 3 this year. When does it expire?",
          a: "At the end of March next year. It is good for 12 calendar months, and calendar months run through the last day of the month." },
        { id: "annual-oral2", type: "oral",
          q: "Show me this airplane's annual is current.",
          a: "I'd find the annual entry in the maintenance records. It must be within 12 calendar months and approved for return to service by an authorized person." }
      ]
    },
    {
      id: "hundred", name: "100-hour", acs: "PA.I.B.K1b", weak: true,
      learn: "Flying for hire, or a rented trainer with instructor, needs 100-hour inspections.",
      src: "14 CFR 91.409(b)",
      watch: "91.409 was reworded effective January 11, 2027. The 100-hour rule for these flights did not change.",
      items: [
        { id: "hundred-sort", type: "sort", bins: ["NOT NEEDED", "NEEDS 100-HOUR"],
          q: "Does this flying need 100-hour inspections?",
          cards: [["Paying passengers on a sightseeing ride", 1], ["Your own plane, family trip", 0], ["Paid lesson in the school's plane", 1], ["Paid lesson in your own plane", 0]],
          why: "Carrying people for hire, or an instructor providing the plane for paid lessons." },
        { id: "hundred-dial", type: "dial", values: [0, 5, 10, 15, 20, 25, 30], answer: 10, unit: "hours",
          q: "Flying to the inspection, how far past 100 hours may you go?",
          why: "Up to 10 hours, only en route to the inspection." },
        { id: "hundred-go", type: "gonogo", answer: "go",
          q: "Your own plane, no hire. 130 hours since a current annual.",
          why: "No hire means no 100-hour. The annual still applies." },
        { id: "hundred-no", type: "gonogo", answer: "nogo",
          q: "Paid lesson in the school's plane. 112 hours since its last inspection.",
          why: "Paid lesson, school's plane: it needed inspection at 100 hours." },
        { id: "hundred-oral1", type: "oral",
          q: "When is a 100-hour inspection required?",
          a: "When carrying people for hire, or giving instruction for hire in an airplane the instructor or school provides. My own airplane on a personal flight needs only the annual." },
        { id: "hundred-oral2", type: "oral",
          q: "You overfly the 100-hour by six hours. Is that ever legal?",
          a: "Yes, but only while flying to a place where the inspection can be done, and never more than 10 hours over. The extra time counts against the next 100 hours." }
      ]
    },
    {
      id: "elt", name: "ELT check", acs: "PA.I.B.K1b", weak: true,
      learn: "The ELT must be inspected every 12 calendar months.",
      src: "14 CFR 91.207(d)",
      items: [
        { id: "elt-log", type: "pic", picture: "log", target: "b",
          today: "JUNE 10, 2027",
          rows: [["a", "Annual", "Oct 2026"], ["b", "ELT inspection", "Apr 2026"], ["c", "Transponder test", "Nov 2025"]],
          q: "One of these has run out. Tap it.",
          why: "The ELT gets 12 calendar months. April 2026 has run out." },
        { id: "elt-dial", type: "dial", values: [1, 3, 6, 12, 18, 24, 36], answer: 12, unit: "calendar months",
          q: "How often must the ELT be inspected?",
          why: "Every 12 calendar months." },
        { id: "elt-no", type: "gonogo", nums: { go: [7, 11], nogo: [14, 22] },
          q: "Cross-country to Dallas. The ELT was last inspected {n} months ago.",
          why: "The ELT inspection is good for 12 calendar months." },
        { id: "elt-oral1", type: "oral",
          q: "What gets checked at the ELT inspection, and how often?",
          a: "Every 12 calendar months. They check installation, battery corrosion, the controls and crash sensor, and that the antenna puts out enough signal." },
        { id: "elt-oral2", type: "oral",
          q: "How do you know your ELT is legal?",
          a: "The records show an ELT inspection within 12 calendar months. I also check the battery replacement date marked on the ELT and in the records." }
      ]
    },
    {
      id: "eltbat", name: "ELT battery", acs: "PA.I.B.K1b", weak: true,
      learn: "Replace the ELT battery after 1 hour's use or half its life.",
      src: "14 CFR 91.207(c)",
      items: [
        { id: "eltbat-dial1", type: "dial", values: [0.5, 1, 2, 3, 5, 10, 24], answer: 1, unit: "total hours of use",
          q: "Past how much total use must the ELT battery be replaced?",
          why: "More than 1 cumulative hour of use." },
        { id: "eltbat-dial2", type: "dial", values: [10, 25, 50, 75, 90, 100], answer: 50, unit: "percent used up",
          q: "Replace the ELT battery when how much useful life is gone?",
          why: "At 50 percent of its useful life." },
        { id: "eltbat-no", type: "gonogo", answer: "nogo",
          q: "Cross-country. The ELT battery passed half its useful life last month.",
          why: "At 50 percent of useful life, it must be replaced." },
        { id: "eltbat-oral", type: "oral",
          q: "When must the ELT battery be replaced or recharged?",
          a: "After more than 1 cumulative hour of use, or when 50 percent of its useful life is gone, whichever comes first. The new date goes on the ELT and in the records." }
      ]
    },
    {
      id: "aviate", name: "AV1ATE", acs: "PA.I.B.K1b", weak: true,
      learn: "AV1ATE lists the inspections: Annual, VOR, 100-hour, Altimeter, Transponder, ELT.",
      src: "14 CFR 91.171, 91.207, 91.409, 91.411, 91.413",
      items: [
        { id: "aviate-b1", type: "build", level: 1, slots: ["A", "V", "1"],
          q: "Build the first half: A, V, 1.",
          tiles: [["A", "Annual"], ["V", "VOR check"], ["1", "100-hour"]], decoys: ["Vacuum pump"],
          why: "Annual, VOR check (IFR only), 100-hour (if it applies)." },
        { id: "aviate-b2", type: "build", level: 1, slots: ["A", "T", "E"],
          q: "Build the second half: A, T, E.",
          tiles: [["A", "Altimeter and static"], ["T", "Transponder"], ["E", "ELT"]], decoys: ["Engine oil"],
          why: "Altimeter and static (IFR only), Transponder, ELT." },
        { id: "aviate-whole", type: "build", level: 2, needs: ["aviate-b1", "aviate-b2"], slots: ["A", "V", "1", "A", "T", "E"],
          q: "Now build all of AV1ATE.",
          tiles: [["A", "Annual"], ["V", "VOR check"], ["1", "100-hour"], ["A", "Altimeter and static"], ["T", "Transponder"], ["E", "ELT"]], decoys: [],
          why: "VOR and altimeter are IFR only. 100-hour depends on hire." },
        { id: "aviate-sort", type: "sort", bins: ["30 DAYS", "12 MONTHS", "24 MONTHS"],
          q: "How long is each one good for?",
          cards: [["Transponder test", 2], ["Annual", 1], ["VOR check (for IFR)", 0], ["ELT inspection", 1], ["Altimeter and static test (for IFR)", 2]],
          why: "VOR 30 days. Annual and ELT 12. Altimeter and transponder 24." },
        { id: "aviate-oral", type: "oral",
          q: "Which inspections does this airplane need for a personal VFR flight?",
          a: "The annual and the ELT inspection, each within 12 calendar months, and the transponder within 24 if I'll use it. VOR and altimeter tests are for IFR. The 100-hour is for hire or a provided trainer. ADs must be current too." }
      ]
    },

    /* ---------- INOPERATIVE EQUIPMENT ---------- */
    {
      id: "inop", name: "Broken items", acs: "PA.I.B.K3a", weak: true,
      learn: "Something's broken? First ask: does any rule require it for this flight?",
      src: "14 CFR 91.213(d), 91.205(b)-(c)",
      items: [
        { id: "inop-sort", type: "sort", bins: ["KEEP CHECKING", "GROUNDED"],
          q: "It's broken. Day VFR, not for hire. Grounded, or keep checking?",
          cards: [["Altimeter", 1], ["Position lights", 0], ["Oil pressure gauge", 1], ["Landing light", 0]],
          why: "Day VFR requires the altimeter and oil pressure gauge. The lights need more checks." },
        { id: "inop-build", type: "build", level: 2, slots: ["1", "2", "3"], ordered: true,
          q: "Something's broken. Put the steps in order.",
          tiles: [["1", "Check it isn't required"], ["2", "Remove or deactivate it"], ["3", "Placard it"]], decoys: [],
          why: "Not required, then removed or deactivated, then placarded." },
        { id: "inop-no1", type: "gonogo", answer: "nogo",
          q: "Day VFR. The oil pressure gauge is dead.",
          why: "Oil pressure is on the 91.205 day VFR list." },
        { id: "inop-go", type: "gonogo", answer: "go",
          q: "Day VFR. Position lights out: not required, deactivated, placarded, judged no hazard.",
          why: "Every 91.213(d) condition is met." },
        { id: "inop-no2", type: "gonogo", answer: "nogo",
          q: "Night VFR. Position lights out, but deactivated and placarded.",
          why: "Night VFR requires position lights. A placard can't fix that." },
        { id: "inop-no3", type: "gonogo", answer: "nogo",
          q: "Day VFR. Landing light dead. You just leave it and go.",
          why: "Even when not required: deactivate it, placard it, decide no hazard." },
        { id: "inop-oral1", type: "oral",
          q: "Your landing light is dead before a day flight. Can we go?",
          a: "Maybe. With no MEL, I check four things: the day VFR type certification equipment, the equipment list, 91.205 and other rules, and ADs. If none require it, it gets removed or deactivated and placarded, and a pilot or mechanic decides it's not a hazard." },
        { id: "inop-oral2", type: "oral",
          q: "You find a dead instrument at preflight. Walk me through your decision.",
          a: "Do I have an approved MEL? If not, I use 91.213(d). Is it required by the type certification, equipment list, 91.205, or an AD? If yes, no go. If no, remove or deactivate it, placard it, and decide it's not a hazard." },
        { id: "inop-oral3", type: "oral",
          q: "Your required gauge is broken. Is there any legal way home?",
          a: "Fix it, or ask the FAA for a special flight permit. 91.213(e) allows operating with inoperative equipment under a special flight permit." }
      ]
    },
    {
      id: "equip", name: "VFR equipment", acs: "PA.I.B.K3", weak: true,
      learn: "91.205 lists required VFR equipment. Night adds more to the day list.",
      src: "14 CFR 91.205(b)-(c)",
      items: [
        { id: "equip-pic1", type: "pic", picture: "panel", target: "asi",
          q: "Tap the instrument on the day VFR required list.",
          why: "Airspeed is on the day list. The others here aren't.",
          show: ["asi", "att", "hdg", "com"] },
        { id: "equip-pic2", type: "pic", picture: "panel", target: "oil",
          q: "Three of these aren't on the day VFR list. Tap the required one.",
          why: "Oil pressure is required for day VFR.",
          show: ["oil", "att", "hdg", "com"] },
        { id: "equip-sort", type: "sort", bins: ["DAY LIST", "NIGHT ADDS IT"],
          q: "Day VFR list, or added for night?",
          cards: [["Fuel gauges", 0], ["Position lights", 1], ["Tachometer", 0], ["Spare fuses", 1], ["Compass", 0]],
          why: "Night adds lights, electrical power, and spare fuses." },
        { id: "equip-no", type: "gonogo", answer: "nogo",
          q: "Day VFR. One fuel gauge reads nothing. You dipped the tanks.",
          why: "A gauge showing fuel in each tank is required." },
        { id: "equip-oral", type: "oral",
          q: "Where do you find the equipment required for VFR flight?",
          a: "91.205, with day VFR in paragraph (b) and night in paragraph (c). I also check the airplane's own equipment list or Kinds of Operations list, and any ADs." }
      ]
    },
    {
      id: "flaps", name: "FLAPS", acs: "PA.I.B.K3", weak: false,
      learn: "Night adds FLAPS: Fuses, Landing light, Anticollision, Position lights, Source of power.",
      src: "14 CFR 91.205(c)",
      items: [
        { id: "flaps-b1", type: "build", level: 1, slots: ["F", "L"],
          q: "Night equipment: build F, L.",
          tiles: [["F", "Fuses, spare"], ["L", "Landing light, if for hire"]], decoys: ["Flashlight", "Life vests"],
          why: "Spare fuses, and a landing light only if for hire." },
        { id: "flaps-b2", type: "build", level: 1, slots: ["A", "P", "S"],
          q: "Night equipment: build A, P, S.",
          tiles: [["A", "Anticollision lights"], ["P", "Position lights"], ["S", "Source of electrical power"]], decoys: ["Panel lights"],
          why: "Anticollision lights, Position lights, Source of power." },
        { id: "flaps-whole", type: "build", level: 2, needs: ["flaps-b1", "flaps-b2"], slots: ["F", "L", "A", "P", "S"],
          q: "Now build all of FLAPS.",
          tiles: [["F", "Fuses, spare"], ["L", "Landing light, if for hire"], ["A", "Anticollision lights"], ["P", "Position lights"], ["S", "Source of electrical power"]], decoys: [],
          why: "All of these are added to the day VFR list." },
        { id: "flaps-go", type: "gonogo", answer: "go",
          q: "Night, not for hire. Landing light out: not required, deactivated, placarded, judged safe.",
          why: "91.205 requires a landing light at night only for hire." },
        { id: "flaps-oral", type: "oral",
          q: "What does night VFR add to your day equipment?",
          a: "FLAPS: spare Fuses I can reach in flight, a Landing light if for hire, Anticollision lights, Position lights, and a Source of electrical power for installed equipment." }
      ]
    },
    {
      id: "tomato", name: "TOMATO FLAMES", acs: "PA.I.B.K3", weak: false,
      learn: "A TOMATO FLAMES covers the main day VFR equipment. Learn it in chunks.",
      src: "14 CFR 91.205(b)",
      items: [
        { id: "tomato-b1", type: "build", level: 1, slots: ["A", "T", "O"],
          q: "Day equipment, chunk 1: build A, T, O.",
          tiles: [["A", "Altimeter"], ["T", "Tachometer"], ["O", "Oil pressure"]], decoys: ["Attitude indicator"],
          why: "Altimeter, Tachometer, Oil pressure." },
        { id: "tomato-b2", type: "build", level: 1, slots: ["M", "A"],
          q: "Day equipment, chunk 2: build M, A.",
          tiles: [["M", "Manifold pressure, altitude engine"], ["A", "Airspeed"]], decoys: ["Marker beacon", "Autopilot"],
          why: "Manifold pressure (altitude engines), Airspeed." },
        { id: "tomato-b3", type: "build", level: 1, slots: ["T", "O"],
          q: "Day equipment, chunk 3: build T, O.",
          tiles: [["T", "Temperature, liquid-cooled engine"], ["O", "Oil temperature, air-cooled engine"]], decoys: ["Turn coordinator", "Outside air temp"],
          why: "Coolant temperature or oil temperature, depending on the engine." },
        { id: "tomato-b4", type: "build", level: 1, slots: ["F", "L", "A"],
          q: "Day equipment, chunk 4: build F, L, A.",
          tiles: [["F", "Fuel gauges"], ["L", "Landing gear indicator, if retractable"], ["A", "Anticollision lights, newer airplanes"]], decoys: ["Landing light"],
          why: "Anticollision for day applies if certificated after March 11, 1996." },
        { id: "tomato-b5", type: "build", level: 1, slots: ["M", "E", "S"],
          q: "Day equipment, chunk 5: build M, E, S.",
          tiles: [["M", "Magnetic compass"], ["E", "ELT"], ["S", "Safety belts"]], decoys: ["Stall horn"],
          why: "Magnetic compass, ELT, Safety belts." },
        { id: "tomato-w1", type: "build", level: 2, needs: ["tomato-b1", "tomato-b2", "tomato-b3"], slots: ["A", "T", "O", "M", "A", "T", "O"],
          q: "Build all of A TOMATO.",
          tiles: [["A", "Altimeter"], ["T", "Tachometer"], ["O", "Oil pressure"], ["M", "Manifold pressure"], ["A", "Airspeed"], ["T", "Temperature, liquid-cooled"], ["O", "Oil temperature"]], decoys: [],
          why: "That's the first seven. FLAMES covers the rest." },
        { id: "tomato-w2", type: "build", level: 2, needs: ["tomato-b4", "tomato-b5"], slots: ["F", "L", "A", "M", "E", "S"],
          q: "Build all of FLAMES.",
          tiles: [["F", "Fuel gauges"], ["L", "Landing gear indicator"], ["A", "Anticollision lights"], ["M", "Magnetic compass"], ["E", "ELT"], ["S", "Safety belts"]], decoys: [],
          why: "Some only apply to certain airplanes, like landing gear lights." },
        { id: "tomato-go", type: "gonogo", answer: "nogo",
          q: "Day VFR, air-cooled engine. The oil temperature gauge is dead.",
          why: "Air-cooled engines need a working oil temperature gauge." },
        { id: "tomato-oral", type: "oral",
          q: "Name the day VFR equipment you must have.",
          a: "A TOMATO FLAMES. Altimeter, Tachometer, Oil pressure, Manifold pressure, Airspeed, Temperature, Oil temperature. Fuel gauges, Landing gear indicator, Anticollision lights, Magnetic compass, ELT, Safety belts. Some depend on the airplane. Shoulder harnesses are also required by manufacture date." }
      ]
    },

    /* ---------- DOCUMENTS ---------- */
    {
      id: "arrow", name: "ARROW", acs: "PA.I.B.K1a", weak: false,
      learn: "ARROW lists the papers that go with the airplane.",
      src: "14 CFR 91.203, 91.9; 47 CFR 87.18; AFH Ch. 2",
      items: [
        { id: "arrow-b1", type: "build", level: 1, slots: ["A", "R", "R"],
          q: "Airplane papers: build A, R, R.",
          tiles: [["A", "Airworthiness certificate"], ["R", "Registration"], ["R", "Radio license, if international"]], decoys: ["Repair receipts"],
          why: "The radio license is only for international flights." },
        { id: "arrow-b2", type: "build", level: 1, slots: ["O", "W"],
          q: "Airplane papers: build O, W.",
          tiles: [["O", "Operating limitations"], ["W", "Weight and balance"]], decoys: ["Owner's address", "Weather briefing"],
          why: "Operating limitations, and current Weight and balance data." },
        { id: "arrow-whole", type: "build", level: 2, needs: ["arrow-b1", "arrow-b2"], slots: ["A", "R", "R", "O", "W"],
          q: "Now build all of ARROW.",
          tiles: [["A", "Airworthiness certificate"], ["R", "Registration"], ["R", "Radio license, if international"], ["O", "Operating limitations"], ["W", "Weight and balance"]], decoys: [],
          why: "Five letters, five things to show the examiner." },
        { id: "arrow-reg", type: "gonogo", answer: "nogo",
          q: "The registration is home on your desk. Everything else is aboard.",
          why: "The registration must be inside the airplane.", src: "14 CFR 91.203(a)(2)" },
        { id: "arrow-radio", type: "gonogo", answer: "go",
          q: "Flight within Texas. No radio station license. Other papers aboard.",
          why: "No individual license is needed without international flights or communications.", src: "47 CFR 87.18(b)" },
        { id: "arrow-oral1", type: "oral",
          q: "Show me the documents that must be in this airplane.",
          a: "ARROW. Airworthiness certificate, Registration, Radio license if flying internationally, Operating limitations (flight manual, markings, placards), and current Weight and balance." }
      ]
    },
    {
      id: "certloc", name: "Certificate spot", acs: "PA.I.B.S1", weak: false,
      learn: "Display the airworthiness certificate at the cabin or cockpit entrance.",
      src: "14 CFR 91.203(b)",
      items: [
        { id: "certloc-pic", type: "pic", picture: "side", target: "door",
          q: "Tap where the airworthiness certificate must be displayed.",
          why: "At the entrance, where passengers or crew can read it." },
        { id: "certloc-no", type: "gonogo", answer: "nogo",
          q: "The airworthiness certificate is aboard, hidden under papers in the baggage area.",
          why: "Aboard isn't enough. It must be displayed and legible." },
        { id: "certloc-oral", type: "oral",
          q: "Where is your airworthiness certificate, and why there?",
          a: "At the cabin or cockpit entrance. 91.203 says it must be displayed there so passengers or crew can read it." }
      ]
    },
    {
      id: "expire", name: "Registration", acs: "PA.I.B.K1a", weak: false,
      learn: "Registration lasts seven years. A standard airworthiness certificate has no set date.",
      src: "14 CFR 47.40(a), 21.181(a)",
      items: [
        { id: "expire-sort", type: "sort", bins: ["NO SET DATE", "HAS AN END DATE"],
          q: "Does it have an end date?",
          cards: [["Registration", 1], ["Standard airworthiness certificate", 0], ["Special flight permit", 1]],
          why: "Standard airworthiness lasts while the airplane is properly maintained and registered." },
        { id: "expire-dial", type: "dial", values: [1, 2, 3, 5, 7, 10, 15], answer: 7, unit: "years",
          q: "How long does an aircraft registration last?",
          why: "Seven years, to the end of the month issued." },
        { id: "expire-no", type: "gonogo", nums: { go: [3, 6], nogo: [8, 11] },
          q: "Registration was issued {n} years ago and never renewed.",
          why: "Registration is good for seven years." },
        { id: "expire-oral", type: "oral",
          q: "When do your registration and airworthiness certificates expire?",
          a: "Registration expires seven years after the last day of the month it was issued. The standard airworthiness certificate has no set date. It stays effective while the airplane is maintained under Parts 43 and 91 and registered in the U.S." }
      ]
    },

    /* ---------- WHO, ADs, PERMITS, MAINTENANCE ---------- */
    {
      id: "who", name: "Who decides", acs: "PA.I.B.K1e", weak: false,
      learn: "Owner or operator keeps it airworthy. The PIC decides if it's safe today.",
      src: "14 CFR 91.403(a), 91.7(b)",
      watch: "Other paragraphs of 91.403 were reworded effective January 11, 2027. Paragraph (a) did not change.",
      items: [
        { id: "who-sort", type: "sort", bins: ["OWNER / OPERATOR", "PILOT IN COMMAND"],
          q: "Whose job is it, first and foremost?",
          cards: [["Decide it's safe for this flight", 1], ["Keep the airplane airworthy", 0], ["Stop the flight if something breaks", 1], ["Make sure ADs are done", 0]],
          why: "Owner or operator maintains. The PIC decides each flight." },
        { id: "who-no", type: "gonogo", answer: "nogo",
          q: "The owner says it's fine. You find a cracked elevator hinge.",
          why: "The PIC decides if it's safe, not the owner." },
        { id: "who-oral1", type: "oral",
          q: "Who is responsible for this airplane being airworthy?",
          a: "The owner or operator is primarily responsible for keeping it airworthy. As pilot in command, I decide whether it's in condition for safe flight today." },
        { id: "who-oral2", type: "oral",
          q: "Something mechanical becomes unairworthy in flight. What does 91.7 say?",
          a: "The pilot in command must discontinue the flight when unairworthy mechanical, electrical, or structural conditions occur." }
      ]
    },
    {
      id: "ad", name: "ADs", acs: "PA.I.B.K1c", weak: false,
      learn: "An Airworthiness Directive is a legal rule. You must comply.",
      src: "14 CFR 39.3, 39.7; FAA SAIB page",
      items: [
        { id: "ad-sort", type: "sort", bins: ["ADVICE ONLY", "MANDATORY"],
          q: "Mandatory, or advice only?",
          cards: [["Airworthiness Directive (AD)", 1], ["Special Airworthiness Information Bulletin (SAIB)", 0], ["Annual inspection", 1]],
          why: "ADs are enforceable rules. SAIBs are information and recommendations." },
        { id: "ad-no", type: "gonogo", answer: "nogo",
          q: "One AD is overdue. Your friend says it's a minor one.",
          why: "Flying with an AD not complied with breaks 39.7." },
        { id: "ad-oral1", type: "oral",
          q: "What is an Airworthiness Directive?",
          a: "A legally enforceable FAA rule for an aircraft, engine, propeller, or appliance. If one applies to my airplane, it must be complied with." },
        { id: "ad-oral2", type: "oral", src: "14 CFR 91.417(a)(2)(v)",
          q: "How do you know this airplane's ADs are done?",
          a: "The maintenance records must show the current status of each applicable AD: the AD number, revision date, how it was complied with, and when any recurring action is next due." }
      ]
    },
    {
      id: "permit", name: "Ferry permit", acs: "PA.I.B.K1d", weak: false,
      learn: "A special flight permit covers an unairworthy plane that can fly safely.",
      src: "14 CFR 21.197(a)",
      items: [
        { id: "permit-sort", type: "sort", bins: ["NO", "YES"],
          q: "Could a special flight permit cover this trip?",
          cards: [["Fly to a shop for repairs", 1], ["Take the family to the beach", 0], ["Escape an approaching hurricane", 1], ["Fly to a storage airport", 1]],
          why: "Repair, storage, delivery, or escaping danger. Not pleasure trips." },
        { id: "permit-no", type: "gonogo", answer: "nogo",
          q: "Annual expired. The shop is 20 miles away. No permit.",
          why: "You need a special flight permit, even for a short hop.", src: "14 CFR 91.409, 21.197" },
        { id: "permit-go", type: "gonogo", answer: "go",
          q: "Annual expired. You hold a permit to the shop and meet its limits.",
          why: "That's what the permit is for.", src: "14 CFR 21.197; PHAK Ch. 9" },
        { id: "permit-oral", type: "oral",
          q: "Your annual ran out and the mechanic is at another airport. Now what?",
          a: "I ask the FAA for a special flight permit, sometimes called a ferry permit. It's for an airplane that doesn't meet every requirement but can still fly safely, for things like getting to a repair base. Then I follow its limits." }
      ]
    },
    {
      id: "prevent", name: "DIY upkeep", acs: "PA.I.B.K2", weak: false,
      learn: "You may do listed preventive maintenance on a plane you own or operate.",
      src: "14 CFR 43.3(g), 43.7(f), Part 43 App. A(c)",
      items: [
        { id: "prevent-sort", type: "sort", bins: ["MECHANIC", "PILOT CAN DO IT"],
          q: "Your own airplane. Who can do this alone?",
          cards: [["Change a tire", 1], ["Clean the spark plugs", 1], ["Replace a cylinder", 0], ["Replace a landing light bulb", 1]],
          why: "Tires, spark plugs and bulbs are on the preventive maintenance list." },
        { id: "prevent-no", type: "gonogo", answer: "nogo",
          q: "You changed your own tire but skipped the logbook entry.",
          why: "No flying until the maintenance entry is made.", src: "14 CFR 91.407(a), 43.9(a)" },
        { id: "prevent-oral1", type: "oral",
          q: "What maintenance may you do yourself as a private pilot?",
          a: "Preventive maintenance listed in Part 43 Appendix A, paragraph (c), on an airplane I own or operate. Examples are tires, batteries, spark plugs, and light bulbs." },
        { id: "prevent-oral2", type: "oral", src: "14 CFR 43.9(a)",
          q: "You changed the battery yourself. What goes in the logbook?",
          a: "What I did, the date I finished, and my signature, certificate number, and kind of certificate. My signature approves it for return to service." }
      ]
    }
  ],

  /* ============================================================
     CASES: "Can this airplane go?"

     The game picks a mission, then builds an airplane out of these
     files. At most one file is a real problem. Some files are TRAPS:
     they look bad but are legal for that mission.

       ok     text when the file is fine
       bad    text when it grounds the airplane
       trap   text when it looks bad but is legal, plus why
       on     which missions that bad or trap version works for
       n      lowest and highest random number used for {n}
     ============================================================ */
  cases: {
    missions: [
      { id: "day", text: "Day VFR. Personal trip to Dallas." },
      { id: "night", text: "Night VFR. Personal trip to Dallas." },
      { id: "ifr", text: "Day IFR in controlled airspace. Personal trip." },
      { id: "lesson", text: "Day VFR. Paid 90-mile lesson in the school's plane." }
    ],
    files: [
      { id: "annual", fact: "annual", label: "Annual inspection", src: "14 CFR 91.409(a)",
        ok: { text: "{n} months ago", n: [2, 11] },
        bad: { text: "{n} months ago", n: [14, 20], on: ["day", "night", "ifr", "lesson"], why: "An annual is good for 12 calendar months." } },
      { id: "xpdr", fact: "xpdr", label: "Transponder test (using it today)", src: "14 CFR 91.413(a)",
        ok: { text: "{n} months ago", n: [13, 23] },
        bad: { text: "{n} months ago", n: [26, 34], on: ["day", "night", "ifr", "lesson"], why: "A transponder test is good for 24 calendar months, VFR included." } },
      { id: "static", fact: "altim", label: "Altimeter and static test", src: "14 CFR 91.411(a)",
        ok: { text: "{n} months ago", n: [13, 23] },
        bad: { text: "{n} months ago", n: [26, 34], on: ["ifr"], why: "IFR in controlled airspace needs it within 24 calendar months." },
        trap: { text: "{n} months ago", n: [26, 34], on: ["day", "night", "lesson"], why: "That test is only required for IFR in controlled airspace." } },
      { id: "vor", fact: "aviate", label: "VOR check (using VOR today)", src: "14 CFR 91.171(a)",
        ok: { text: "{n} days ago", n: [6, 27] },
        bad: { text: "{n} days ago, no other program", n: [38, 70], on: ["ifr"], why: "IFR using VOR needs a check within 30 days." },
        trap: { text: "{n} days ago", n: [38, 90], on: ["day", "night", "lesson"], why: "The 30-day VOR check is only for IFR." } },
      { id: "elt", fact: "elt", label: "ELT inspection", src: "14 CFR 91.207(d)",
        ok: { text: "{n} months ago", n: [2, 11] },
        bad: { text: "{n} months ago", n: [14, 20], on: ["day", "night", "ifr", "lesson"], why: "The ELT needs inspection every 12 calendar months." } },
      { id: "eltbat", fact: "eltbat", label: "ELT battery", src: "14 CFR 91.207(c)",
        ok: { text: "{n} percent of its life used", n: [10, 44] },
        bad: { text: "{n} percent of its life used", n: [55, 85], on: ["day", "night", "ifr", "lesson"], why: "Replace the ELT battery at 50 percent of its useful life." } },
      { id: "hours", fact: "hundred", label: "Since last annual or 100-hour", src: "14 CFR 91.409(b)",
        ok: { text: "{n} flight hours", n: [12, 85] },
        bad: { text: "{n} flight hours", n: [114, 140], on: ["lesson"], why: "Paid lessons in the school's plane need inspection every 100 hours." },
        trap: { text: "{n} flight hours", n: [114, 180], on: ["day", "night", "ifr"], why: "Personal flights don't need 100-hour inspections." } },
      { id: "reg", fact: "expire", label: "Registration", src: "14 CFR 47.40(a)", group: "reg",
        ok: { text: "Aboard, issued {n} years ago", n: [2, 6] },
        bad: { text: "Aboard, issued {n} years ago, never renewed", n: [8, 11], on: ["day", "night", "ifr", "lesson"], why: "Registration expires after seven years." } },
      { id: "regdesk", fact: "arrow", label: "Registration", src: "14 CFR 91.203(a)(2)", group: "reg",
        ok: { text: "Aboard and current" },
        bad: { text: "Current, but at home on a desk", on: ["day", "night", "ifr", "lesson"], why: "The registration must be inside the airplane." } },
      { id: "radio", fact: "arrow", label: "Radio station license", src: "47 CFR 87.18(b)",
        ok: { text: "Aboard" },
        trap: { text: "None. The flight stays in Texas", on: ["day", "night", "ifr", "lesson"], why: "The radio license is only for international flights." } },
      { id: "cert", fact: "certloc", label: "Airworthiness certificate", src: "14 CFR 91.203(b)",
        ok: { text: "Displayed at the cabin entrance" },
        bad: { text: "In a box in the baggage area", on: ["day", "night", "ifr", "lesson"], why: "It must be displayed at the cabin or cockpit entrance." } },
      { id: "ad", fact: "ad", label: "Airworthiness Directives", src: "14 CFR 39.7",
        ok: { text: "All complied with" },
        bad: { text: "One overdue. It's a small one", on: ["day", "night", "ifr", "lesson"], why: "Every applicable AD is mandatory, small or not." } },
      { id: "saib", fact: "ad", label: "Special info bulletin (SAIB)", src: "FAA SAIB page",
        ok: { text: "None apply" },
        trap: { text: "One not followed", on: ["day", "night", "ifr", "lesson"], why: "SAIBs are advice. Only ADs are mandatory." } },
      { id: "oil", fact: "inop", label: "Oil pressure gauge", src: "14 CFR 91.205(b)(5)",
        ok: { text: "Works" },
        bad: { text: "Dead. Placarded INOPERATIVE", on: ["day", "night", "ifr", "lesson"], why: "Oil pressure is required for VFR and IFR. A placard can't fix that." } },
      { id: "fuel", fact: "equip", label: "Fuel gauges", src: "14 CFR 91.205(b)(9)",
        ok: { text: "All work" },
        bad: { text: "Left one dead. Tank was dipped", on: ["day", "night", "ifr", "lesson"], why: "A working gauge is required for each tank." } },
      { id: "oiltemp", fact: "tomato", label: "Oil temp gauge (air-cooled engine)", src: "14 CFR 91.205(b)(7)",
        ok: { text: "Works" },
        bad: { text: "Dead", on: ["day", "night", "ifr", "lesson"], why: "Air-cooled engines need a working oil temperature gauge." } },
      { id: "pos", fact: "inop", label: "Position lights", src: "14 CFR 91.205(c)(2), 91.213(d)",
        ok: { text: "Work" },
        bad: { text: "Dead. Deactivated and placarded", on: ["night"], why: "Night flight requires position lights. A placard can't fix that." },
        trap: { text: "Dead. Deactivated, placarded, safe", on: ["day", "ifr", "lesson"], why: "Position lights are on the night list, not the day list." } },
      { id: "ldg", fact: "flaps", label: "Landing light (not on equipment list)", src: "14 CFR 91.205(c)(4), 91.213(d)",
        ok: { text: "Works" },
        trap: { text: "Dead. Deactivated, placarded, safe", on: ["night"], why: "At night, a landing light is required only for hire." } },
      { id: "fuses", fact: "flaps", label: "Spare fuses (this plane uses fuses)", src: "14 CFR 91.205(c)(6)",
        ok: { text: "Within reach" },
        bad: { text: "None aboard", on: ["night"], why: "Night flight requires spare fuses the pilot can reach." },
        trap: { text: "None aboard", on: ["day", "ifr", "lesson"], why: "Spare fuses are on the night list only." } },
      { id: "tire", fact: "prevent", label: "Owner changed a tire", src: "14 CFR 91.407(a), 43.9(a)",
        ok: { text: "Logged and signed" },
        bad: { text: "Good job, but never logged", on: ["day", "night", "ifr", "lesson"], why: "No flying until the maintenance entry is made." } }
    ]
  }
};
