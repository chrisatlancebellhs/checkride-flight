/* ============================================================
   AIRWORTHY: ALL THE WORDS AND RULES LIVE IN THIS FILE

   HOW TO EDIT
   - Change only the words between "quotation marks", or the numbers.
   - Keep every comma, bracket and quote where it is.
   - Keep each line the player reads to 15 words or fewer.
     Examiner answers (a) can be longer.
   - Never change an "id". Your saved progress is tied to it.

   WHAT IS IN HERE
     facts    the topics, plus the out-loud examiner questions
     trips    the kinds of rentals and lessons
     papers   everything on an airplane that can expire or break
     rentals  renters who walk in, and "pilots", what to check on them
     events   surprises where you pick what to do
     goals    what you save up for

   Dollar amounts are made up for the game. The rules are real.
   Airworthiness facts were read in their official sources on 2026-12-29
   (eCFR current as of 2026-12-23). Pilot Qualifications facts were read
   on 2026-12-31 (eCFR current as of 2026-12-28).
   ============================================================ */

window.CONTENT = {
  checked: "2026-12-31",

  facts: [
    { id: "xpdr", name: "Transponder", acs: "PA.I.B.K1b", weak: true,
      learn: "The transponder must be tested every 24 calendar months.",
      src: "14 CFR 91.413(a)",
      oral: [
        { id: "xpdr-oral1",
          q: "How often must your transponder be tested, and does that apply to VFR?",
          a: "Every 24 calendar months. Yes, it applies to VFR too. The rule is about using the transponder, not about flying IFR." },
        { id: "xpdr-oral2",
          q: "Show me your transponder is legal to use today.",
          a: "I'd find the transponder test entry in the maintenance records and check it is within the last 24 calendar months." } ] },

    { id: "altim", name: "Altimeter test", acs: "PA.I.B.K1b", weak: true,
      learn: "IFR needs the altimeter and static system tested every 24 calendar months.",
      src: "14 CFR 91.411(a)",
      oral: [
        { id: "altim-oral1",
          q: "Your static system test expired last month. Can you still fly VFR?",
          a: "Yes, as far as that test goes. 91.411 requires it for IFR in controlled airspace. I'd still check the transponder test, because that one applies to VFR too." },
        { id: "altim-oral2",
          q: "What does 91.411 require, and when?",
          a: "Each static system, altimeter, and automatic altitude reporting system tested within 24 calendar months. It is required to fly IFR in controlled airspace." } ] },

    { id: "annual", name: "Annual", acs: "PA.I.B.K1b", weak: true,
      learn: "An annual is good for 12 calendar months.",
      src: "14 CFR 91.409(a); PHAK Ch. 9",
      watch: "91.409 was reworded effective January 11, 2027. The 12 calendar month limit did not change.",
      oral: [
        { id: "annual-oral1",
          q: "Your annual was done March 3 this year. When does it expire?",
          a: "At the end of March next year. It is good for 12 calendar months, and calendar months run through the last day of the month." },
        { id: "annual-oral2",
          q: "Show me this airplane's annual is current.",
          a: "I'd find the annual entry in the maintenance records. It must be within 12 calendar months and approved for return to service by an authorized person." } ] },

    { id: "hundred", name: "100-hour", acs: "PA.I.B.K1b", weak: true,
      learn: "Flying for hire, or a rented trainer with instructor, needs 100-hour inspections.",
      src: "14 CFR 91.409(b)",
      watch: "91.409 was reworded effective January 11, 2027. The 100-hour rule for these flights did not change.",
      oral: [
        { id: "hundred-oral1",
          q: "When is a 100-hour inspection required?",
          a: "When carrying people for hire, or giving instruction for hire in an airplane the instructor or school provides. My own airplane on a personal flight needs only the annual." },
        { id: "hundred-oral2",
          q: "You overfly the 100-hour by six hours. Is that ever legal?",
          a: "Yes, but only while flying to a place where the inspection can be done, and never more than 10 hours over. The extra time counts against the next 100 hours." } ] },

    { id: "elt", name: "ELT check", acs: "PA.I.B.K1b", weak: true,
      learn: "The ELT must be inspected every 12 calendar months.",
      src: "14 CFR 91.207(d)",
      oral: [
        { id: "elt-oral1",
          q: "What gets checked at the ELT inspection, and how often?",
          a: "Every 12 calendar months. They check installation, battery corrosion, the controls and crash sensor, and that the antenna puts out enough signal." },
        { id: "elt-oral2",
          q: "How do you know your ELT is legal?",
          a: "The records show an ELT inspection within 12 calendar months. I also check the battery replacement date marked on the ELT and in the records." } ] },

    { id: "eltbat", name: "ELT battery", acs: "PA.I.B.K1b", weak: true,
      learn: "Replace the ELT battery after 1 hour's use or half its life.",
      src: "14 CFR 91.207(c)",
      oral: [
        { id: "eltbat-oral",
          q: "When must the ELT battery be replaced or recharged?",
          a: "After more than 1 cumulative hour of use, or when 50 percent of its useful life is gone, whichever comes first. The new date goes on the ELT and in the records." } ] },

    { id: "aviate", name: "AV1ATE", acs: "PA.I.B.K1b", weak: true,
      learn: "AV1ATE lists the inspections: Annual, VOR, 100-hour, Altimeter, Transponder, ELT.",
      src: "14 CFR 91.171, 91.207, 91.409, 91.411, 91.413",
      oral: [
        { id: "aviate-oral",
          q: "Which inspections does this airplane need for a personal VFR flight?",
          a: "The annual and the ELT inspection, each within 12 calendar months, and the transponder within 24 if I'll use it. VOR and altimeter tests are for IFR. The 100-hour is for hire or a provided trainer. ADs must be current too." } ] },

    { id: "inop", name: "Broken items", acs: "PA.I.B.K3a", weak: true,
      learn: "Something's broken? First ask: does any rule require it for this flight?",
      src: "14 CFR 91.213(d), 91.205(b)-(c)",
      oral: [
        { id: "inop-oral1",
          q: "Your landing light is dead before a day flight. Can we go?",
          a: "Maybe. With no MEL, I check four things: the day VFR type certification equipment, the equipment list, 91.205 and other rules, and ADs. If none require it, it gets removed or deactivated and placarded, and a pilot or mechanic decides it's not a hazard." },
        { id: "inop-oral2",
          q: "You find a dead instrument at preflight. Walk me through your decision.",
          a: "Do I have an approved MEL? If not, I use 91.213(d). Is it required by the type certification, equipment list, 91.205, or an AD? If yes, no go. If no, remove or deactivate it, placard it, and decide it's not a hazard." },
        { id: "inop-oral3",
          q: "Your required gauge is broken. Is there any legal way home?",
          a: "Fix it, or ask the FAA for a special flight permit. 91.213(e) allows operating with inoperative equipment under a special flight permit." } ] },

    { id: "equip", name: "VFR equipment", acs: "PA.I.B.K3", weak: true,
      learn: "91.205 lists required VFR equipment. Night adds more to the day list.",
      src: "14 CFR 91.205(b)-(c)",
      oral: [
        { id: "equip-oral",
          q: "Where do you find the equipment required for VFR flight?",
          a: "91.205, with day VFR in paragraph (b) and night in paragraph (c). I also check the airplane's own equipment list or Kinds of Operations list, and any ADs." } ] },

    { id: "flaps", name: "FLAPS", acs: "PA.I.B.K3", weak: false,
      learn: "Night adds FLAPS: Fuses, Landing light, Anticollision, Position lights, Source of power.",
      src: "14 CFR 91.205(c)",
      oral: [
        { id: "flaps-oral",
          q: "What does night VFR add to your day equipment?",
          a: "FLAPS: spare Fuses I can reach in flight, a Landing light if for hire, Anticollision lights, Position lights, and a Source of electrical power for installed equipment." } ] },

    { id: "tomato", name: "TOMATO FLAMES", acs: "PA.I.B.K3", weak: false,
      learn: "A TOMATO FLAMES covers the main day VFR equipment. Learn it in chunks.",
      src: "14 CFR 91.205(b)",
      oral: [
        { id: "tomato-oral",
          q: "Name the day VFR equipment you must have.",
          a: "A TOMATO FLAMES. Altimeter, Tachometer, Oil pressure, Manifold pressure, Airspeed, Temperature, Oil temperature. Fuel gauges, Landing gear indicator, Anticollision lights, Magnetic compass, ELT, Safety belts. Some depend on the airplane. Shoulder harnesses are also required by manufacture date." } ] },

    { id: "arrow", name: "ARROW", acs: "PA.I.B.K1a", weak: false,
      learn: "ARROW lists the papers that go with the airplane.",
      src: "14 CFR 91.203, 91.9; 47 CFR 87.18; AFH Ch. 2",
      oral: [
        { id: "arrow-oral1",
          q: "Show me the documents that must be in this airplane.",
          a: "ARROW. Airworthiness certificate, Registration, Radio license if flying internationally, Operating limitations (flight manual, markings, placards), and current Weight and balance." } ] },

    { id: "certloc", name: "Certificate spot", acs: "PA.I.B.S1", weak: false,
      learn: "Display the airworthiness certificate at the cabin or cockpit entrance.",
      src: "14 CFR 91.203(b)",
      oral: [
        { id: "certloc-oral",
          q: "Where is your airworthiness certificate, and why there?",
          a: "At the cabin or cockpit entrance. 91.203 says it must be displayed there so passengers or crew can read it." } ] },

    { id: "expire", name: "Registration", acs: "PA.I.B.K1a", weak: false,
      learn: "Registration lasts seven years. A standard airworthiness certificate has no set date.",
      src: "14 CFR 47.40(a), 21.181(a)",
      oral: [
        { id: "expire-oral",
          q: "When do your registration and airworthiness certificates expire?",
          a: "Registration expires seven years after the last day of the month it was issued. The standard airworthiness certificate has no set date. It stays effective while the airplane is maintained under Parts 43 and 91 and registered in the U.S." } ] },

    { id: "who", name: "Who decides", acs: "PA.I.B.K1e", weak: false,
      learn: "Owner or operator keeps it airworthy. The PIC decides if it's safe today.",
      src: "14 CFR 91.403(a), 91.7(b)",
      watch: "Other paragraphs of 91.403 were reworded effective January 11, 2027. Paragraph (a) did not change.",
      oral: [
        { id: "who-oral1",
          q: "Who is responsible for this airplane being airworthy?",
          a: "The owner or operator is primarily responsible for keeping it airworthy. As pilot in command, I decide whether it's in condition for safe flight today." },
        { id: "who-oral2",
          q: "Something mechanical becomes unairworthy in flight. What does 91.7 say?",
          a: "The pilot in command must discontinue the flight when unairworthy mechanical, electrical, or structural conditions occur." } ] },

    { id: "ad", name: "ADs", acs: "PA.I.B.K1c", weak: false,
      learn: "An Airworthiness Directive is a legal rule. You must comply.",
      src: "14 CFR 39.3, 39.7; FAA SAIB page",
      oral: [
        { id: "ad-oral1",
          q: "What is an Airworthiness Directive?",
          a: "A legally enforceable FAA rule for an aircraft, engine, propeller, or appliance. If one applies to my airplane, it must be complied with." },
        { id: "ad-oral2", src: "14 CFR 91.417(a)(2)(v)",
          q: "How do you know this airplane's ADs are done?",
          a: "The maintenance records must show the current status of each applicable AD: the AD number, revision date, how it was complied with, and when any recurring action is next due." } ] },

    { id: "permit", name: "Ferry permit", acs: "PA.I.B.K1d", weak: false,
      learn: "A special flight permit covers an unairworthy plane that can fly safely.",
      src: "14 CFR 21.197(a)",
      oral: [
        { id: "permit-oral",
          q: "Your annual ran out and the mechanic is at another airport. Now what?",
          a: "I ask the FAA for a special flight permit, sometimes called a ferry permit. It's for an airplane that doesn't meet every requirement but can still fly safely, for things like getting to a repair base. Then I follow its limits." } ] },

    { id: "prevent", name: "DIY upkeep", acs: "PA.I.B.K2", weak: false,
      learn: "You may do listed preventive maintenance on a plane you own or operate.",
      src: "14 CFR 43.3(g), 43.7(f), Part 43 App. A(c)",
      oral: [
        { id: "prevent-oral1",
          q: "What maintenance may you do yourself as a private pilot?",
          a: "Preventive maintenance listed in Part 43 Appendix A, paragraph (c), on an airplane I own or operate. Examples are tires, batteries, spark plugs, and light bulbs." },
        { id: "prevent-oral2", src: "14 CFR 43.9(a)",
          q: "You changed the battery yourself. What goes in the logbook?",
          a: "What I did, the date I finished, and my signature, certificate number, and kind of certificate. My signature approves it for return to service." } ] },

    /* ---------- Pilot Qualifications (ACS Area I, Task A) ---------- */
    { id: "review", name: "Flight review", acs: "PA.I.A.K1", weak: false,
      learn: "You need a flight review every 24 calendar months to act as PIC.",
      src: "14 CFR 61.56(c)",
      oral: [
        { id: "review-oral1", src: "14 CFR 61.56(a), (c)",
          q: "What does a flight review involve, and how often do you need one?",
          a: "Every 24 calendar months. At least 1 hour of ground training and 1 hour of flight training with an authorized instructor, who then endorses my logbook." },
        { id: "review-oral2", src: "14 CFR 61.56(d), (e)",
          q: "Is there any way to skip the flight review?",
          a: "Yes. Passing a checkride for a certificate or rating counts. So does finishing a phase of an FAA-sponsored pilot proficiency program. Either one has to be within the same 24 calendar months." } ] },

    { id: "med", name: "Medical", acs: "PA.I.A.K3", weak: true,
      learn: "A third-class medical lasts 60 calendar months, or 24 from age 40.",
      src: "14 CFR 61.23(d)(3)",
      oral: [
        { id: "med-oral1",
          q: "How long is your third-class medical good for?",
          a: "It depends on my age on the day of the exam. Under 40, it lasts 60 calendar months. At 40 or older, 24 calendar months. It runs through the last day of that month." },
        { id: "med-oral2", src: "14 CFR 61.23(a)(3), 61.23(d)",
          q: "What class of medical does a private pilot need?",
          a: "At least a third-class, unless I'm flying under BasicMed. A first-class or second-class works too. For private flying they last just as long as a third-class." } ] },

    { id: "pax", name: "Passengers", acs: "PA.I.A.K1", weak: false,
      learn: "Passengers need you to have 3 takeoffs and landings in 90 days.",
      src: "14 CFR 61.57(a)",
      oral: [
        { id: "pax-oral1",
          q: "What do you need before you can carry passengers during the day?",
          a: "Three takeoffs and three landings in the last 90 days, with me as the only one on the controls. They must be in the same category and class, and the same type if a type rating is required. In a tailwheel airplane, they must be to a full stop." },
        { id: "pax-oral2", src: "14 CFR 61.57(a)(1), (a)(2)",
          q: "You haven't flown in four months. Can you go fly alone?",
          a: "Yes, as long as my flight review and medical are good. The 90-day rule is about carrying people. I can go alone in the daytime and get my three takeoffs and landings." } ] },

    { id: "nightpax", name: "Night landings", acs: "PA.I.A.K1", weak: true,
      learn: "Night passengers need 3 takeoffs and 3 full-stop landings at night.",
      src: "14 CFR 61.57(b)",
      oral: [
        { id: "nightpax-oral1",
          q: "What does it take to carry passengers at night?",
          a: "Three takeoffs and three landings to a full stop in the last 90 days, done at night. Here night means from 1 hour after sunset to 1 hour before sunrise." },
        { id: "nightpax-oral2",
          q: "You did three night touch-and-goes last week. Are you night current?",
          a: "No. For night passengers, the landings must be to a full stop." } ] },

    { id: "docs", name: "What to carry", acs: "PA.I.A.K4", weak: false,
      learn: "Carry your pilot certificate, photo ID, and medical on every flight.",
      src: "14 CFR 61.3(a), (c)",
      oral: [
        { id: "docs-oral1",
          q: "Which documents must you have with you to fly as pilot in command?",
          a: "My pilot certificate, a government photo ID, and my medical certificate. If I'm using BasicMed, my U.S. driver's license takes the place of the medical." },
        { id: "docs-oral2", src: "14 CFR 61.51(i)(1), 61.3(l)",
          q: "Who can ask to see your pilot certificate?",
          a: "The FAA, the NTSB, any federal, state, or local law enforcement officer, and the TSA." },
        { id: "docs-oral3", src: "14 CFR 61.60",
          q: "You moved. What do you owe the FAA?",
          a: "My new permanent mailing address, in writing, within 30 days. After 30 days I can't use my certificate until I've told them." } ] },

    { id: "pay", name: "Sharing costs", acs: "PA.I.A.K2", weak: false,
      learn: "A private pilot can't fly for pay, and must cover a full share.",
      src: "14 CFR 61.113(a), (c)",
      oral: [
        { id: "pay-oral1",
          q: "Can your passengers chip in for the flight?",
          a: "Yes, but I have to pay at least my equal share. We can only split fuel, oil, airport fees, and rental fees." },
        { id: "pay-oral2", src: "14 CFR 61.113(b)",
          q: "Can you ever be paid for a flight as a private pilot?",
          a: "Only in narrow cases. One is a business trip, if the flying is only incidental to my job and I'm not carrying passengers or property for pay." } ] },

    { id: "endorse", name: "Endorsements", acs: "PA.I.A.K2", weak: false,
      learn: "Over 200 horsepower needs a one-time high-performance endorsement.",
      src: "14 CFR 61.31(f)",
      oral: [
        { id: "endorse-oral1",
          q: "What makes an airplane high performance, and what do you need to fly it?",
          a: "An engine of more than 200 horsepower. I need ground and flight training and a one-time logbook endorsement from an instructor." },
        { id: "endorse-oral2", src: "14 CFR 61.1(b), 61.31(e)",
          q: "What is a complex airplane?",
          a: "For land airplanes: retractable landing gear, flaps, and a controllable pitch propeller. It also takes training and a one-time endorsement." } ] },

    { id: "sick", name: "Fit to fly", acs: "PA.I.A.K3", weak: false,
      learn: "A medical condition can ground you even with a current medical certificate.",
      src: "14 CFR 61.53(a)",
      oral: [
        { id: "sick-oral",
          q: "Your medical is current, but you start a new medicine. Can you fly?",
          a: "Not until I know. If the condition or the medicine means I couldn't meet the medical standards, I can't act as pilot in command, no matter what date is on the certificate. I'd ask my aviation medical examiner." } ] },

    { id: "basic", name: "BasicMed", acs: "PA.I.A.K5", weak: false,
      learn: "BasicMed needs a course every 24 calendar months, an exam every 48.",
      src: "14 CFR 61.23(c)(3)",
      oral: [
        { id: "basic-oral1",
          q: "What does it take to fly under BasicMed?",
          a: "A U.S. driver's license, and an FAA medical held at some point after July 14, 2006. Then an online medical course every 24 calendar months, and an exam by a state-licensed physician every 48 calendar months." },
        { id: "basic-oral2", src: "14 CFR 61.113(i)",
          q: "What are the limits when you fly under BasicMed?",
          a: "An airplane authorized for no more than 7 occupants and 12,500 pounds, with no more than 6 passengers. No higher than 18,000 feet MSL, no faster than 250 knots indicated, and inside the United States unless the other country allows it." } ] },

    { id: "logbook", name: "Logbook", acs: "PA.I.A.K1", weak: false,
      learn: "Log the training and currency you need. You needn't carry your logbook.",
      src: "14 CFR 61.51(a), (i)",
      watch: "The FAA has a published future change to 61.51. Recheck this one before your checkride.",
      oral: [
        { id: "logbook-oral1",
          q: "Do you have to log every flight?",
          a: "No. I have to log the training and experience I use for a certificate, rating, or flight review, and the flights that keep me current." },
        { id: "logbook-oral2", src: "14 CFR 61.19(c)",
          q: "When does your pilot certificate expire?",
          a: "It doesn't. It stays valid unless it's surrendered, suspended, or revoked. What runs out is my medical, my flight review, and my recent experience." } ] },

    { id: "ready", name: "Legal vs ready", acs: "PA.I.A.R1", weak: false,
      learn: "Current means legal. Proficient means you can handle today's flight.",
      src: "FAA-H-8083-2A Ch. 3",
      oral: [
        { id: "ready-oral",
          q: "What's the difference between being current and being proficient?",
          a: "Current means I've met the FAA's minimums, like three landings in 90 days. Proficient means I can really handle the conditions I expect today. I can be current and still not be ready." } ] },

    { id: "newplane", name: "New airplane", acs: "PA.I.A.R2", weak: false,
      learn: "Unfamiliar airplanes and avionics are a risk, even when you're legal.",
      src: "FAA-H-8083-2A Ch. 2, 3",
      oral: [
        { id: "newplane-oral",
          q: "You're about to rent an airplane with avionics you've never used. What do you do?",
          a: "I treat it as a real risk. I'd study the handbook and avionics guide, fly with an instructor who knows it, and stick to easy conditions until I can use it without staring inside." } ] }
  ],

  /* ============================================================
     TRIPS: {city} is filled in with a random Texas city.
     "when" must always say day or night, and VFR or IFR.
     ============================================================ */
  cities: ["Dallas", "Waco", "Austin", "Houston", "San Antonio", "Tyler", "Galveston"],
  trips: [
    { id: "day", when: "DAY VFR", text: "Rental to {city}.", pay: [220, 340] },
    { id: "night", when: "NIGHT VFR", text: "Rental to {city}.", pay: [360, 500] },
    { id: "lesson", when: "DAY VFR LESSON", text: "Paid 90-mile lesson. Your airplane, your instructor.", pay: [460, 640] },
    { id: "ifr", when: "DAY IFR", text: "Rental to {city}, controlled airspace.", pay: [620, 880] }
  ],

  /* ============================================================
     PAPERS: things on an airplane that expire or break.

       months   counts up every month; over "limit" it has expired
       hours    flight hours; over "limit" it is due
       percent  battery life used; at "limit" it is due
       good/off words shown when it is fine, and when it is not
       on       trips where expired or broken means NO-GO
       why      the reason it grounds the airplane on those trips
       legal    the reason it is still legal on every other trip
       fix      what the button says, and what it costs
     They appear in this order, one new one at a time.
     "needs" waits until that kind of trip is unlocked.
     ============================================================ */
  papers: [
    { id: "annual", fact: "annual", label: "Annual inspection", src: "14 CFR 91.409(a)",
      months: { start: [8, 10], limit: 12 }, on: ["day", "night", "ifr", "lesson"],
      why: "An annual is good for 12 calendar months.", fix: { say: "Get an annual", cost: 380 } },
    { id: "xpdr", fact: "xpdr", label: "Transponder test (using it today)", src: "14 CFR 91.413(a)",
      months: { start: [17, 23], limit: 24 }, on: ["day", "night", "ifr", "lesson"],
      why: "The transponder needs a test every 24 calendar months, VFR included.", fix: { say: "Test the transponder", cost: 110 } },
    { id: "oil", fact: "inop", label: "Oil pressure gauge", src: "14 CFR 91.205(b)(5)",
      good: "Works", off: "Dead. Placarded INOPERATIVE", on: ["day", "night", "ifr", "lesson"],
      why: "Oil pressure is required equipment. A placard can't fix that.", fix: { say: "Replace the gauge", cost: 160 } },
    { id: "pos", fact: "inop", label: "Position lights", src: "14 CFR 91.205(c)(2), 91.213(d)",
      good: "Work", off: "Dead. Deactivated, placarded, safe", on: ["night"],
      why: "Night flight requires position lights. A placard can't fix that.",
      legal: "Position lights are on the night list, not the day list.", fix: { say: "Replace the lights", cost: 70 } },
    { id: "elt", fact: "elt", label: "ELT inspection", src: "14 CFR 91.207(d)",
      months: { start: [7, 11], limit: 12 }, on: ["day", "night", "ifr", "lesson"],
      why: "The ELT needs inspection every 12 calendar months.", fix: { say: "Inspect the ELT", cost: 80 } },
    { id: "static", fact: "altim", label: "Altimeter and static test", src: "14 CFR 91.411(a)",
      months: { start: [22, 24], limit: 24 }, on: ["ifr"],
      why: "IFR in controlled airspace needs this test every 24 calendar months.",
      legal: "The altimeter and static test is only for IFR in controlled airspace.", fix: { say: "Test the altimeter system", cost: 140 } },
    { id: "fuel", fact: "equip", label: "Fuel gauges", src: "14 CFR 91.205(b)(9)",
      good: "All work", off: "Left one dead. Tank was dipped", on: ["day", "night", "ifr", "lesson"],
      why: "Each fuel tank needs a working gauge. Dipping doesn't replace it.", fix: { say: "Repair the gauge", cost: 150 } },
    { id: "regdesk", fact: "arrow", label: "Registration paper", src: "14 CFR 91.203(a)(2)",
      good: "In the airplane", off: "Current, but at home on your desk", on: ["day", "night", "ifr", "lesson"],
      why: "The registration must be inside the airplane.", fix: { say: "Drive home and get it", cost: 20 } },
    { id: "ad", fact: "ad", label: "Airworthiness Directives (ADs)", src: "14 CFR 39.7",
      good: "All complied with", off: "One overdue. It's a small one", on: ["day", "night", "ifr", "lesson"],
      why: "Every AD that applies is mandatory, small or not.", fix: { say: "Comply with the AD", cost: 190 } },
    { id: "hours", fact: "hundred", label: "Since last annual or 100-hour", src: "14 CFR 91.409(b)", needs: "lesson",
      hours: { start: [70, 96], limit: 100, each: [5, 12] }, on: ["lesson"],
      why: "Paid lessons in your airplane need an inspection every 100 hours.",
      legal: "Renting to a pilot without an instructor doesn't need a 100-hour.", fix: { say: "Get a 100-hour inspection", cost: 240 } },
    { id: "eltbat", fact: "eltbat", label: "ELT battery", src: "14 CFR 91.207(c)",
      percent: { start: [38, 47], limit: 50, each: [2, 4] }, on: ["day", "night", "ifr", "lesson"],
      why: "Replace the ELT battery at 50 percent of its useful life.", fix: { say: "Replace the battery", cost: 90 } },
    { id: "ldg", fact: "flaps", label: "Landing light (not on equipment list)", src: "14 CFR 91.205(c)(4), 91.213(d)", needs: "night",
      good: "Works", off: "Dead. Deactivated, placarded, safe", on: [],
      why: "", legal: "A landing light is only required at night when flying for hire.", fix: { say: "Replace the light", cost: 60 } },
    { id: "fuses", fact: "flaps", label: "Spare fuses (this plane uses fuses)", src: "14 CFR 91.205(c)(6)", needs: "night",
      good: "Within reach", off: "None aboard", on: ["night"],
      why: "Night flight requires spare fuses the pilot can reach.",
      legal: "Spare fuses are only on the night list.", fix: { say: "Buy spare fuses", cost: 10 } },
    { id: "cert", fact: "certloc", label: "Airworthiness certificate", src: "14 CFR 91.203(b)",
      good: "Displayed at the cabin entrance", off: "In a box in the baggage area", on: ["day", "night", "ifr", "lesson"],
      why: "It must be displayed at the cabin or cockpit entrance.", fix: { say: "Put it back on display", cost: 5 } },
    { id: "radio", fact: "arrow", label: "Radio station license", src: "47 CFR 87.18(b)",
      good: "Aboard", off: "None. Trips stay in Texas", on: [],
      why: "", legal: "The radio license is only for international flights.", fix: { say: "Apply for a license", cost: 120 } },
    { id: "vor", fact: "aviate", label: "VOR check (using VOR today)", src: "14 CFR 91.171(a)", needs: "ifr",
      good: "12 days ago", off: "44 days ago, no other program", on: ["ifr"],
      why: "IFR using VOR needs a check within 30 days.",
      legal: "The 30-day VOR check is only for IFR.", fix: { say: "Do a VOR check", cost: 15 } },
    { id: "reg", fact: "expire", label: "Registration issued", src: "14 CFR 47.40(a)",
      months: { start: [80, 83], limit: 84 }, on: ["day", "night", "ifr", "lesson"],
      why: "Registration expires seven years after the month it was issued.", fix: { say: "Renew the registration", cost: 30 } },
    { id: "tire", fact: "prevent", label: "You changed a tire", src: "14 CFR 91.407(a), 43.9(a)",
      good: "Logged and signed", off: "Good job, but never logged", on: ["day", "night", "ifr", "lesson"],
      why: "No flying until the maintenance entry is made.", fix: { say: "Write the log entry", cost: 5 } },
    { id: "saib", fact: "ad", label: "Special info bulletin (SAIB)", src: "FAA SAIB page",
      good: "None apply", off: "One not followed", on: [],
      why: "", legal: "SAIBs are advice. Only ADs are mandatory.", fix: { say: "Do what it suggests", cost: 170 } },
    { id: "oiltemp", fact: "tomato", label: "Oil temp gauge (air-cooled engine)", src: "14 CFR 91.205(b)(7)",
      good: "Works", off: "Dead", on: ["day", "night", "ifr", "lesson"],
      why: "Air-cooled engines need a working oil temperature gauge.", fix: { say: "Replace the gauge", cost: 140 } }
  ],

  /* ============================================================
     RENTERS: {name} and {city} are filled in at random.
     ============================================================ */
  names: ["Alex", "Jordan", "Sam", "Casey", "Riley", "Morgan", "Taylor", "Jamie", "Avery", "Quinn", "Drew", "Robin"],
  rentals: [
    { id: "rday", when: "DAY VFR", text: "{name} flies alone to {city}.", pay: [220, 340] },
    { id: "rpax", when: "DAY VFR", text: "{name} takes two friends to {city}.", pay: [300, 420] },
    { id: "rnsolo", when: "NIGHT VFR", needs: "night", text: "{name} flies alone to {city} at 10 PM.", pay: [380, 520] },
    { id: "rnight", when: "NIGHT VFR", needs: "night", text: "{name} takes two friends to {city} at 10 PM.", pay: [440, 600] }
  ],

  /* ============================================================
     PILOT PAPERS: same layout as PAPERS above. Every renter is a
     private pilot. Extra words:
       trap     more months than this looks expired but isn't
       hide     trips where this line would make no sense
       without  hidden when that other line is a problem
       med, hp  only for renters with that medical or that airplane
     ============================================================ */
  pilots: [
    { id: "p-review", fact: "review", label: "Flight review", src: "14 CFR 61.56(c)",
      months: { limit: 24 }, on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "A flight review is good for 24 calendar months, even flying alone.", fix: { say: "Set up a flight review", cost: 90 } },
    { id: "p-med40", fact: "med", med: "old", label: "Third-class medical (age 46 at exam)", src: "14 CFR 61.23(d)(3)(ii)",
      months: { limit: 24 }, on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "At 40 or older, a third-class medical lasts 24 calendar months.", fix: { say: "Rebook after a new medical", cost: 60 } },
    { id: "p-land", fact: "pax", label: "Takeoffs and landings, last 90 days", src: "14 CFR 61.57(a)(1)",
      good: "3 of each", off: "2 of each", on: ["rpax"], hide: ["rnsolo", "rnight"],
      why: "Carrying people takes 3 takeoffs and 3 landings within 90 days.",
      legal: "The 90-day landing rule only applies when carrying people.", fix: { say: "Get landings with an instructor", cost: 50 } },
    { id: "p-cert", fact: "docs", label: "Pilot certificate", src: "14 CFR 61.3(a)(1)",
      good: "In their wallet", off: "Home on the dresser", on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "The pilot certificate must be with them or in the airplane.", fix: { say: "Send them home to get it", cost: 15 } },
    { id: "p-night", fact: "nightpax", needs: "night", without: "p-land", label: "After-dark landings, last 90 days", src: "14 CFR 61.57(b)(1)",
      good: "3 full stops, 3 takeoffs", off: "3 touch-and-goes", on: ["rnight"],
      why: "Night passengers need 3 takeoffs and 3 full-stop landings after dark.",
      legal: "The night landing rule only applies when carrying people after dark.", fix: { say: "Night landings with an instructor", cost: 70 } },
    { id: "p-pay", fact: "pay", label: "Who pays for the flight", src: "14 CFR 61.113(c)",
      good: "Three people, split evenly", off: "The two friends pay it all", on: ["rpax", "rnight"], hide: ["rday", "rnsolo"],
      why: "A private pilot must pay at least an equal share.", fix: { say: "Make the pilot pay a third", cost: 10 } },
    { id: "p-med39", fact: "med", med: "young", label: "Third-class medical (age 31 at exam)", src: "14 CFR 61.23(d)(3)(i)",
      months: { limit: 60, trap: 24 }, on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "Under 40 at the exam, a third-class medical lasts 60 calendar months.",
      legal: "Under 40 at the exam, a third-class medical lasts 60 calendar months.", fix: { say: "Rebook after a new medical", cost: 60 } },
    { id: "p-hp", fact: "endorse", hp: "big", label: "High-performance sign-off (235 hp)", src: "14 CFR 61.31(f)",
      good: "In the logbook", off: "None. Learned to fly in 2024", on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "More than 200 horsepower requires a high-performance endorsement.", fix: { say: "Get trained and endorsed", cost: 120 } },
    { id: "p-sick", fact: "sick", label: "Health today", src: "14 CFR 61.53(a)",
      good: "Healthy. No new medicine", off: "New medicine their FAA doctor says grounds them", on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "A disqualifying medicine grounds the pilot. A current medical doesn't fix that.", fix: { say: "Rebook once they're cleared", cost: 40 } },
    { id: "p-hp200", fact: "endorse", hp: "small", label: "High-performance sign-off (200 hp)", src: "14 CFR 61.31(f)",
      good: "In the logbook", off: "None. Learned to fly in 2024", on: [],
      why: "", legal: "High performance means more than 200 horsepower. Exactly 200 isn't.", fix: { say: "Get trained and endorsed", cost: 120 } },
    { id: "p-course", fact: "basic", med: "basic", label: "BasicMed online course", src: "14 CFR 61.23(c)(3)(i)(C)",
      months: { limit: 24, noEdge: true }, on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "The BasicMed course must be redone every 24 calendar months.", fix: { say: "Retake the online course", cost: 10 } },
    { id: "p-exam", fact: "basic", med: "basic", label: "BasicMed doctor's exam", src: "14 CFR 61.23(c)(3)(i)(D)",
      months: { limit: 48, trap: 24, noEdge: true }, on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "BasicMed needs a doctor's exam every 48 calendar months.",
      legal: "The BasicMed exam lasts 48 calendar months. The course is every 24.", fix: { say: "Rebook after a doctor's exam", cost: 60 } },
    { id: "p-book", fact: "logbook", label: "Logbook", src: "14 CFR 61.51(i)", notMed: "basic",
      good: "In their flight bag", off: "Up to date, but at home", on: [],
      why: "", legal: "Private pilots don't have to carry their logbook.", fix: { say: "Send them home to get it", cost: 15 } },
    { id: "p-id", fact: "docs", label: "Photo ID", src: "14 CFR 61.3(a)(2)", notMed: "basic",
      good: "Driver's license, on them", off: "Left at home", on: ["rday", "rpax", "rnsolo", "rnight"],
      why: "Pilots must have a photo ID with them or in the airplane.", fix: { say: "Send them home to get it", cost: 15 } },
    { id: "p-issued", fact: "logbook", label: "Plastic pilot certificate issued", src: "14 CFR 61.19(c)(1)", without: "p-cert",
      good: "Last year", off: "14 years ago, never renewed", on: [],
      why: "", legal: "Pilot certificates have no expiration date.", fix: { say: "Order a new card", cost: 10 } }
  ],

  /* ============================================================
     EVENTS: pick what to do.
       how   best    legal and smart
             costly  legal, but you spent more than you had to
             bad     not legal (add "risky: true" if it is legal but unwise)
     ============================================================ */
  events: [
    { id: "ev-permit", fact: "permit", src: "14 CFR 21.197(a); PHAK Ch. 9",
      q: "An annual ran out Friday. Your mechanic is 20 miles away.",
      picks: [
        { say: "Fly it over. It's 20 miles", how: "bad", cash: -350, then: "Distance doesn't matter. An overdue annual needs a special flight permit." },
        { say: "Get a special flight permit", how: "best", cash: -20, then: "That permit covers a safe airplane flying to maintenance." },
        { say: "Pay the mechanic to drive here", how: "costly", cash: -260, then: "Legal, but a special flight permit would have been cheaper." } ] },
    { id: "ev-permit2", fact: "permit", src: "14 CFR 21.197(a)(4)",
      q: "Hurricane coming. One airplane is out of annual but flies fine.",
      picks: [
        { say: "Ask for a special flight permit", how: "best", cash: 150, then: "Escaping danger is one reason the FAA can issue one." },
        { say: "It's an emergency. Just go", how: "bad", cash: -300, then: "You still need the permit. The rule already covers escaping danger." },
        { say: "Leave it and hope", how: "costly", cash: -200, then: "Legal, but a special flight permit could have moved it." } ] },
    { id: "ev-tire", fact: "prevent", src: "14 CFR 43.3(g), 43.9(a), App. A(c)(1)",
      q: "Flat tire on your own airplane. A renter is an hour away.",
      picks: [
        { say: "Change it myself and log it", how: "best", cash: 180, then: "Tires are preventive maintenance. Owner-pilots may do it, then log it." },
        { say: "Change it and skip the log", how: "bad", cash: -250, then: "The work was fine. Flying without the log entry isn't." },
        { say: "Pay a shop to come out", how: "costly", cash: -140, then: "Legal, but a pilot may change a tire on their own airplane." } ] },
    { id: "ev-cylinder", fact: "prevent", src: "14 CFR 43.3(g), App. A(c)",
      q: "An engine cylinder needs replacing. You own good tools.",
      picks: [
        { say: "Do it myself and log it", how: "bad", cash: -400, then: "Replacing a cylinder isn't on the preventive maintenance list." },
        { say: "Hire a mechanic", how: "best", cash: -120, then: "Pilots may only do what's on the preventive maintenance list." } ] },
    { id: "ev-ad", fact: "ad", src: "14 CFR 39.3, 39.7",
      q: "A new Airworthiness Directive arrives. It covers your engine.",
      picks: [
        { say: "Do what it says, on schedule", how: "best", cash: -60, then: "An AD is a legal rule, not a suggestion." },
        { say: "File it. The engine runs fine", how: "bad", cash: -350, then: "ADs are legally enforceable. Ignoring one grounds the airplane." } ] },
    { id: "ev-saib", fact: "ad", src: "FAA SAIB page",
      q: "An SAIB suggests an extra hose inspection. Trips are booked.",
      picks: [
        { say: "Read it, plan it, keep flying", how: "best", cash: 160, then: "An SAIB is information and advice. It doesn't ground you." },
        { say: "Cancel every trip today", how: "costly", cash: -220, then: "Cautious, but not required. Only an AD is mandatory." } ] },
    { id: "ev-hinge", fact: "who", src: "14 CFR 91.7(b)",
      q: "Your renter finds a cracked hinge. You really need this rental.",
      picks: [
        { say: "Back the renter. Ground it", how: "best", cash: 60, then: "The pilot in command decides whether it's safe to fly." },
        { say: "Tell them it passed inspection", how: "bad", cash: -400, then: "An inspection doesn't outrank the pilot in command's decision today." } ] },
    { id: "ev-who", fact: "who", src: "14 CFR 91.403(a)",
      q: "Your renter missed an overdue AD. Who was supposed to keep up with it?",
      picks: [
        { say: "Me. I own the airplane", how: "best", cash: 80, then: "The owner or operator is primarily responsible for keeping it airworthy." },
        { say: "The renter. They flew it", how: "bad", cash: -200, then: "The renter checks before flight, but you're primarily responsible for upkeep." },
        { say: "The mechanic, of course", how: "bad", cash: -200, then: "The mechanic does the work. You're primarily responsible for getting it done." } ] },
    { id: "ev-overfly", fact: "hundred", src: "14 CFR 91.409(b)",
      q: "Your trainer hits 100 hours, two flying hours from the shop.",
      picks: [
        { say: "Fly it straight to the shop", how: "best", cash: 90, then: "You may go up to 10 hours over, only to reach the inspection." },
        { say: "Squeeze in one paid lesson first", how: "bad", cash: -350, then: "The extra 10 hours is only for getting to the inspection." },
        { say: "Truck it to the shop", how: "costly", cash: -300, then: "Legal, but you may fly up to 10 hours over to get there." } ] },
    { id: "ev-school", fact: "hundred", src: "14 CFR 91.409(b)",
      q: "You start paid lessons in your airplane. Is the annual enough?",
      picks: [
        { say: "No. Add 100-hour inspections", how: "best", cash: 120, then: "Paid lessons in an airplane you provide need 100-hour inspections." },
        { say: "Yes. The annual covers it", how: "bad", cash: -300, then: "Paid lessons in your airplane also need one every 100 hours." } ] },
    { id: "ev-cert", fact: "certloc", src: "14 CFR 91.203(b)",
      q: "A renter wants the airworthiness certificate tucked away in the glove box.",
      picks: [
        { say: "Sure, as long as it's aboard", how: "bad", cash: -150, then: "Aboard isn't enough. It must be displayed at the entrance." },
        { say: "No. It stays by the door", how: "best", cash: 50, then: "It must be displayed and readable at the cabin or cockpit entrance." } ] },
    { id: "ev-elt", fact: "elt", src: "14 CFR 91.207(f)(10)",
      q: "The ELT goes out for repair. Back in three weeks.",
      picks: [
        { say: "Log it, placard it, keep flying", how: "best", cash: 200, then: "Legal for up to 90 days with the log entry and placard." },
        { say: "Just keep flying", how: "bad", cash: -300, then: "You need a log entry and a placard: ELT not installed." },
        { say: "Park it for three weeks", how: "costly", cash: -180, then: "Legal, but a log entry and placard allow up to 90 days." } ] },
    { id: "ev-xpdr", fact: "xpdr", src: "14 CFR 91.413(a)",
      q: "Renter: \"Your transponder test expired. But I'm VFR, so who cares?\"",
      picks: [
        { say: "Right. That's an IFR rule", how: "bad", cash: -250, then: "The transponder test applies any time you use it, VFR too." },
        { say: "Hold on. It gets tested first", how: "best", cash: 60, then: "You can't use the transponder past 24 calendar months." } ] },
    { id: "ev-altim", fact: "altim", src: "14 CFR 91.411(a)",
      q: "A VFR renter sees the altimeter test is 30 months old.",
      picks: [
        { say: "You're legal. Have a good flight", how: "best", cash: 230, then: "That test is only required for IFR in controlled airspace." },
        { say: "Cancel the trip", how: "costly", cash: -90, then: "Not needed for VFR. That test is for IFR in controlled airspace." } ] },
    { id: "ev-gyro", fact: "inop", src: "14 CFR 91.213(d)",
      q: "Day VFR. The heading indicator died. No rule or list requires it.",
      picks: [
        { say: "Deactivate, placard, decide it's safe", how: "best", cash: 220, then: "Not required, deactivated, placarded, and no hazard. That's 91.213(d)." },
        { say: "Tell them to ignore it", how: "bad", cash: -250, then: "Even if it isn't required, remove or deactivate it and placard it." },
        { say: "Cancel the trip", how: "costly", cash: -90, then: "Legal, but it could fly once deactivated, placarded, and judged safe." } ] },
    { id: "ev-reg", fact: "expire", src: "14 CFR 47.40(a), 21.181(a)",
      q: "Mail: your seven-year registration ends this month.",
      picks: [
        { say: "Renew it now", how: "best", cash: -15, then: "Registration lasts seven years. Then you must have renewed it." },
        { say: "Skip it. The annual is current", how: "bad", cash: -300, then: "Different papers. An annual doesn't keep registration alive." } ] },
    { id: "ev-fuses", fact: "flaps", src: "14 CFR 91.205(c)(6)",
      q: "Night rental. The spare fuses are in the baggage area.",
      picks: [
        { say: "Move them where the pilot can reach", how: "best", cash: 150, then: "Spare fuses must be reachable by the pilot in flight." },
        { say: "They're aboard. Good enough", how: "bad", cash: -200, then: "Aboard isn't enough. The pilot must reach them in flight." } ] },
    { id: "ev-battery", fact: "eltbat", src: "14 CFR 91.207(c)(1)",
      q: "Someone bumped the ELT on. It transmitted for two hours.",
      picks: [
        { say: "Replace the battery", how: "best", cash: -60, then: "Past 1 total hour of use, the battery must be replaced." },
        { say: "Switch it off and go", how: "bad", cash: -250, then: "After more than 1 total hour of use, replace the battery." } ] },

    /* ---------- Pilot Qualifications ---------- */
    { id: "ev-age", fact: "med", src: "14 CFR 61.23(d)(3)(i)",
      q: "Medical exam at age 39, thirty months ago. The renter is 41 now.",
      picks: [
        { say: "Still good. Hand over the keys", how: "best", cash: 230, then: "Age on exam day counts. Under 40 means 60 calendar months." },
        { say: "Expired. Send them home", how: "costly", cash: -90, then: "It was good. Age on exam day counts, not age today." } ] },
    { id: "ev-class", fact: "med", src: "14 CFR 61.23(d)(1)(iv)",
      q: "Renter, 30, has a first-class medical from two years ago. Private flight.",
      picks: [
        { say: "Good. It still works for this", how: "best", cash: 220, then: "For private flying, under 40, it lasts 60 calendar months." },
        { say: "Expired. First-class is 12 months", how: "costly", cash: -90, then: "That's for airline captains. For private flying it lasts 60 calendar months." } ] },
    { id: "ev-ride", fact: "review", src: "14 CFR 61.56(d)(1)",
      q: "Renter: no flight review in three years, but passed an instrument checkride last year.",
      picks: [
        { say: "Good to go", how: "best", cash: 220, then: "A checkride for a rating takes the place of a flight review." },
        { say: "Make them get a flight review", how: "costly", cash: -90, then: "Not needed. The checkride within 24 calendar months counts." } ] },
    { id: "ev-tng", fact: "nightpax", src: "14 CFR 61.57(b)(1)",
      q: "Renter wants to take friends up tonight. Recent night landings: three touch-and-goes.",
      picks: [
        { say: "Three full stops first", how: "best", cash: 60, then: "Night passengers require landings to a full stop." },
        { say: "Three is three. Go", how: "bad", cash: -300, then: "Touch-and-goes don't count for carrying passengers at night." } ] },
    { id: "ev-dusk", fact: "nightpax", src: "14 CFR 61.57(b)(1)",
      q: "Renter with friends. Current for day, not night. Landing 30 minutes after sunset.",
      picks: [
        { say: "Legal. Don't be late", how: "best", cash: 230, then: "This rule starts 1 hour after sunset, not at sunset." },
        { say: "Cancel. That's night", how: "costly", cash: -90, then: "Legal. The night passenger rule starts 1 hour after sunset." } ] },
    { id: "ev-tail", fact: "pax", src: "14 CFR 61.57(a)(1)(ii)",
      q: "Renter, one passenger, daytime, your tailwheel airplane. Three recent landings, all touch-and-goes.",
      picks: [
        { say: "Three full stops first", how: "best", cash: 60, then: "Tailwheel landings must be to a full stop, even for day passengers." },
        { say: "Fine for daytime. Go", how: "bad", cash: -300, then: "True for nosewheel airplanes. Tailwheel landings must be to a full stop." } ] },
    { id: "ev-solo", fact: "pax", src: "14 CFR 61.57(a)",
      q: "Renter has no landings in five months. Otherwise current. Flying alone, daytime.",
      picks: [
        { say: "Legal. Go get three landings", how: "best", cash: 200, then: "The 90-day rule only applies when carrying people." },
        { say: "Not legal. Send them home", how: "costly", cash: -90, then: "Alone in the daytime is legal. That's how you get current." } ] },
    { id: "ev-friends", fact: "pay", src: "14 CFR 61.113(c)",
      q: "Friends offer to pay for the renter's whole flight as a thank-you.",
      picks: [
        { say: "The pilot still pays a full share", how: "best", cash: 80, then: "A private pilot can't pay less than an equal share." },
        { say: "A gift is a gift. Take it", how: "bad", cash: -300, then: "Then the pilot pays less than an equal share. Not allowed." } ] },
    { id: "ev-boss", fact: "pay", src: "14 CFR 61.113(b)",
      q: "A renter flies alone to a work meeting. The boss will repay the cost.",
      picks: [
        { say: "Legal. Have a good meeting", how: "best", cash: 230, then: "The flying is only incidental to the job, with nothing carried for pay." },
        { say: "Not legal. Turn it down", how: "costly", cash: -90, then: "It was legal. The flying is only incidental to the job." } ] },
    { id: "ev-deliver", fact: "pay", src: "14 CFR 61.113(a)",
      q: "A shop offers your private-pilot renter $200 to fly parts to Waco.",
      picks: [
        { say: "No. That's flying for pay", how: "best", cash: 0, then: "Private pilots can't carry property for pay." },
        { say: "Sure. It's only parts", how: "bad", cash: -350, then: "Carrying people or property for pay takes more than a private certificate." } ] },
    { id: "ev-noid", fact: "docs", src: "14 CFR 61.3(a)(2)",
      q: "Renter has a pilot certificate and medical, but no photo ID.",
      picks: [
        { say: "Go get the ID first", how: "best", cash: 60, then: "All three must be with the pilot or in the airplane." },
        { say: "Two out of three is fine", how: "bad", cash: -200, then: "Photo ID is required too." } ] },
    { id: "ev-moved", fact: "docs", src: "14 CFR 61.60",
      q: "Renter moved 45 days ago and never told the FAA.",
      picks: [
        { say: "Notify the FAA, then fly", how: "best", cash: 70, then: "After 30 days, no flying until the FAA has the new address." },
        { say: "Paperwork can wait. Go", how: "bad", cash: -250, then: "After 30 days, the certificate can't be used until they notify." } ] },
    { id: "ev-200", fact: "endorse", src: "14 CFR 61.31(f)",
      q: "Renter has no high-performance endorsement. Your airplane has exactly 200 horsepower.",
      picks: [
        { say: "Legal. Hand over the keys", how: "best", cash: 230, then: "High performance means more than 200 horsepower." },
        { say: "Not without the endorsement", how: "costly", cash: -90, then: "It isn't needed. The rule starts above 200 horsepower." } ] },
    { id: "ev-once", fact: "endorse", src: "14 CFR 61.31(f)(1)(ii)",
      q: "The renter's high-performance endorsement is eight years old.",
      picks: [
        { say: "Still good", how: "best", cash: 220, then: "It's a one-time endorsement. It doesn't expire." },
        { say: "Expired. Get a new one", how: "costly", cash: -90, then: "It's a one-time endorsement. It doesn't expire." } ] },
    { id: "ev-ground", fact: "sick", src: "14 CFR 61.53(a)",
      q: "Renter's medical is current. Yesterday their examiner said a new condition disqualifies them.",
      picks: [
        { say: "No flying until it's cleared", how: "best", cash: 0, then: "Knowing about it grounds the pilot, whatever the certificate's date." },
        { say: "The medical hasn't expired. Go", how: "bad", cash: -350, then: "A known disqualifying condition grounds the pilot right away." } ] },
    { id: "ev-eight", fact: "basic", src: "14 CFR 61.113(i)(1)",
      q: "BasicMed renter wants a plane authorized for eight people. Only two are going.",
      picks: [
        { say: "Pick a smaller airplane", how: "best", cash: 100, then: "BasicMed stops at airplanes authorized for 7 occupants." },
        { say: "Only two aboard. Fine", how: "bad", cash: -300, then: "What counts is how many it's authorized to carry. The limit is 7." } ] },
    { id: "ev-never", fact: "basic", src: "14 CFR 61.23(c)(3)(i)(B)",
      q: "New renter never had an FAA medical. They want to use BasicMed.",
      picks: [
        { say: "Get an FAA medical first", how: "best", cash: 60, then: "BasicMed requires having held one after July 14, 2006." },
        { say: "A driver's license is enough", how: "bad", cash: -300, then: "They must have held an FAA medical after July 14, 2006." } ] },
    { id: "ev-unlogged", fact: "logbook", src: "14 CFR 61.51(a)(2)",
      q: "Renter made three landings yesterday but never logged them. Two passengers are waiting.",
      picks: [
        { say: "Log them, then go", how: "best", cash: 220, then: "Flights that keep you current must be logged." },
        { say: "They happened. Just go", how: "bad", cash: -200, then: "Flights used for currency must be written down." } ] },
    { id: "ev-gusty", fact: "ready", src: "FAA-H-8083-2A Ch. 2, 3",
      q: "Renter is legal, but hasn't flown in two months. Gusty crosswinds today.",
      picks: [
        { say: "Send an instructor along", how: "best", cash: 180, then: "Current isn't the same as proficient. Match the pilot to the day." },
        { say: "Legal is legal. Go", how: "bad", risky: true, cash: -300, then: "Nothing illegal, but they may not be ready for this wind." } ] },
    { id: "ev-glass", fact: "newplane", src: "FAA-H-8083-2A Ch. 2, 3",
      q: "Renter has only flown round gauges. This airplane has glass screens.",
      picks: [
        { say: "Avionics lesson first", how: "best", cash: 160, then: "Unfamiliar avionics pull your eyes and attention inside." },
        { say: "They'll figure it out up there", how: "bad", risky: true, cash: -280, then: "Legal, but learning new avionics in flight is a real risk." } ] },
    { id: "ev-newtype", fact: "newplane", src: "FAA-H-8083-2A Ch. 2, 3",
      q: "Renter has never flown this model and wants to go at night.",
      picks: [
        { say: "Daytime checkout first", how: "best", cash: 160, then: "Unfamiliar airplane plus night stacks up risk. Take one away." },
        { say: "They're legal. Go", how: "bad", risky: true, cash: -280, then: "Legal, but two new risks at once is how trouble starts." } ] }
  ],

  /* ============================================================
     GOALS: the steps to win, bought in this order. After the last one,
     you have won and can keep adding airplanes.
     ============================================================ */
  mission: "Turn one old airplane into a full flight school.",
  goals: [
    { id: "night", cost: 900, name: "Night rentals", say: "Night trips pay more. Night rules apply." },
    { id: "plane", cost: 1800, name: "Second airplane", say: "Twice the trips. Twice the paperwork." },
    { id: "lesson", cost: 2600, name: "Paid lessons", say: "Your instructors teach in your airplanes. Watch the hours." },
    { id: "plane", cost: 3800, name: "Third airplane", say: "Another set of clocks starts running." },
    { id: "ifr", cost: 5000, name: "IFR rentals", say: "The best pay yet. The strictest paperwork." }
  ]
};
