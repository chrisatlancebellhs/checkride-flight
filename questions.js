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
              (more is the plain explanation behind the round i button)
     trips    the kinds of rentals and lessons
     papers   everything on an airplane that can expire or break
     rentals  renters who walk in, and "pilots", what to check on them
     events   surprises where you pick what to do
     weather  the sky on each trip
     perks    small upgrades you earn along the way
     goals    what you save up for

   Dollar amounts are made up for the game. The rules are real.
   Airworthiness facts were read in their official sources on 2026-12-29
   (eCFR current as of 2026-12-23). Pilot Qualifications facts were read
   on 2026-12-31 (eCFR current as of 2026-12-28). Weather facts were read
   on 2026-12-31 in the 2026 Aviation Weather Handbook (FAA-H-8083-28B),
   the AIM, PHAK Ch. 12 and the eCFR.
   ============================================================ */

window.CONTENT = {
  checked: "2026-12-31",

  facts: [
    { id: "xpdr", name: "Transponder", also: ["altim"], acs: "PA.I.B.K1b", weak: true,
      learn: "The transponder must be tested every 24 calendar months.",
      what: { say: "The transponder is a radio in your panel. It's where you set the four-digit code, like 1200. Radar on the ground sends out a signal, and your transponder answers by itself with that code. If it reports altitude, it sends that too. That's how a controller can tell which dot is you.", src: "AIM 4-5-2" },
      more: "The rule is about using the transponder, so it covers VFR flights too. Calendar months run through the end of the month: a test done March 5, 2026 is good through March 31, 2028. Don't mix it up with the altimeter and static test. That one also lasts 24 calendar months, but it's for IFR.",
      src: "14 CFR 91.413(a)",
      oral: [
        { id: "xpdr-oral1",
          q: "How often must your transponder be tested, and does that apply to VFR?",
          a: "Every 24 calendar months. Yes, it applies to VFR too. The rule is about using the transponder, not about flying IFR." },
        { id: "xpdr-oral2",
          q: "Show me your transponder is legal to use today.",
          a: "I'd find the transponder test entry in the maintenance records and check it is within the last 24 calendar months." } ] },

    { id: "altim", name: "Altimeter test", also: ["xpdr"], acs: "PA.I.B.K1b", weak: true,
      learn: "IFR needs the altimeter and static system tested every 24 calendar months.",
      what: { say: "The static system is a small hole in the airplane, plus thin tubes behind the panel. The hole is the static port. It lets still outside air reach three instruments: the altimeter, the vertical speed indicator and the airspeed indicator. Air pressure drops as you climb, and the altimeter turns that into feet. If the hole is blocked, the altimeter freezes at one altitude. The test checks for leaks, water and blockages, and checks that the altimeter reads right.", src: "PHAK Ch. 8; 14 CFR Part 43 App. E(a)(1), (a)(2)", pic: "static", tip: "On your next preflight, ask your instructor to show you the static port on your airplane." },
      more: "This test makes sure the altimeter and static system read correctly. It's required to fly IFR in controlled airspace, so an expired one doesn't stop a VFR flight. The transponder test is separate, and that one does apply to VFR.",
      src: "14 CFR 91.411(a)",
      oral: [
        { id: "altim-oral1",
          q: "Your static system test expired last month. Can you still fly VFR?",
          a: "Yes, as far as that test goes. 91.411 requires it for IFR in controlled airspace. I'd still check the transponder test, because that one applies to VFR too." },
        { id: "altim-oral2",
          q: "What does 91.411 require, and when?",
          a: "Each static system, altimeter, and automatic altitude reporting system tested within 24 calendar months. It is required to fly IFR in controlled airspace." } ] },

    { id: "annual", name: "Annual", also: ["hundred"], acs: "PA.I.B.K1b", weak: true,
      learn: "An annual is good for 12 calendar months.",
      more: "Go to the month of the last annual, then to the same month a year later. It's good through the last day of that month. Done July 8, 2026? Good through July 31, 2027. Once it runs out, you can't fly, not even to the mechanic, without a special flight permit.",
      src: "14 CFR 91.409(a); PHAK Ch. 9",
      watch: "91.409 was reworded effective January 11, 2027. The 12 calendar month limit did not change.",
      oral: [
        { id: "annual-oral1",
          q: "Your annual was done March 3 this year. When does it expire?",
          a: "At the end of March next year. It is good for 12 calendar months, and calendar months run through the last day of the month." },
        { id: "annual-oral2",
          q: "Show me this airplane's annual is current.",
          a: "I'd find the annual entry in the maintenance records. It must be within 12 calendar months and approved for return to service by an authorized person." } ] },

    { id: "hundred", name: "100-hour", also: ["annual"], acs: "PA.I.B.K1b", weak: true,
      learn: "Flying for hire, or a rented trainer with instructor, needs 100-hour inspections.",
      more: "Two cases need it: carrying people for hire, and giving instruction for hire in an airplane the instructor or school provides. It counts flight hours, not months. You may go up to 10 hours over, only to reach the place that does the inspection, and those extra hours come off the next 100. An annual can count as a 100-hour. A 100-hour can't count as an annual, unless someone authorized to do annuals does it and enters it as one.",
      src: "14 CFR 91.409(b)",
      watch: "91.409 was reworded effective January 11, 2027. The 100-hour rule for these flights did not change.",
      oral: [
        { id: "hundred-oral1",
          q: "When is a 100-hour inspection required?",
          a: "When carrying people for hire, or giving instruction for hire in an airplane the instructor or school provides. My own airplane on a personal flight needs only the annual." },
        { id: "hundred-oral2",
          q: "You overfly the 100-hour by six hours. Is that ever legal?",
          a: "Yes, but only while flying to a place where the inspection can be done, and never more than 10 hours over. The extra time counts against the next 100 hours." } ] },

    { id: "elt", name: "ELT check", also: ["eltbat"], acs: "PA.I.B.K1b", weak: true,
      learn: "The ELT must be inspected every 12 calendar months.",
      what: { say: "ELT stands for emergency locator transmitter. It's a small battery-powered radio carried in the airplane. After a crash, it sends out a signal that helps searchers find you. The older ones use 121.5. The newer ones use 406 and can also say whose airplane it is.", src: "AIM 6-2-4" },
      more: "The ELT is the emergency beacon. There are two separate clocks. The inspection is every 12 calendar months. The battery has its own limits: more than 1 hour of use, or half its useful life. If the ELT is taken out for repair, you may fly up to 90 days with a log entry and a placard.",
      src: "14 CFR 91.207(d)",
      oral: [
        { id: "elt-oral1",
          q: "What gets checked at the ELT inspection, and how often?",
          a: "Every 12 calendar months. They check installation, battery corrosion, the controls and crash sensor, and that the antenna puts out enough signal." },
        { id: "elt-oral2",
          q: "How do you know your ELT is legal?",
          a: "The records show an ELT inspection within 12 calendar months. I also check the battery replacement date marked on the ELT and in the records." } ] },

    { id: "eltbat", name: "ELT battery", also: ["elt"], acs: "PA.I.B.K1b", weak: true,
      learn: "Replace the ELT battery after 1 hour's use or half its life.",
      more: "Whichever comes first: more than 1 hour of total use, or half its useful life gone. The hour adds up over time, so several short accidental activations can count. The new date must be marked on the ELT and entered in the records.",
      src: "14 CFR 91.207(c)",
      oral: [
        { id: "eltbat-oral",
          q: "When must the ELT battery be replaced or recharged?",
          a: "After more than 1 cumulative hour of use, or when 50 percent of its useful life is gone, whichever comes first. The new date goes on the ELT and in the records." } ] },

    { id: "aviate", name: "AV1ATE", also: ["annual", "hundred", "altim", "xpdr", "elt"], acs: "PA.I.B.K1b", weak: true,
      learn: "AV1ATE lists the inspections: Annual, VOR, 100-hour, Altimeter, Transponder, ELT.",
      more: "A memory trick for the inspections. Annual: 12 calendar months. VOR: 30 days, IFR use only. 100-hour: for hire. Altimeter and static: 24 calendar months, IFR. Transponder: 24 calendar months, whenever you use it. ELT: 12 calendar months. For a personal VFR day, think annual, transponder and ELT.",
      src: "14 CFR 91.171, 91.207, 91.409, 91.411, 91.413",
      oral: [
        { id: "aviate-oral",
          q: "Which inspections does this airplane need for a personal VFR flight?",
          a: "The annual and the ELT inspection, each within 12 calendar months, and the transponder within 24 if I'll use it. VOR and altimeter tests are for IFR. The 100-hour is for hire or a provided trainer. ADs must be current too." } ] },

    { id: "inop", name: "Broken items", also: ["equip"], acs: "PA.I.B.K3a", weak: true,
      learn: "Something's broken? First ask: does any rule require it for this flight?",
      more: "With no Minimum Equipment List, ask four questions. Is it part of the day VFR equipment the airplane was certified with? Is it required by the equipment list or Kinds of Operations list? Does 91.205 or another rule require it for this flight? Does an AD require it? One yes means no-go. All no? Remove or deactivate it, placard it, and a pilot or mechanic decides it isn't a hazard.",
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

    { id: "equip", name: "VFR equipment", also: ["inop"], acs: "PA.I.B.K3", weak: true,
      learn: "91.205 lists required VFR equipment. Night adds more to the day list.",
      more: "Paragraph (b) is day VFR. Paragraph (c) is night VFR, which means everything for day plus a few more items. So the same broken part can be fine at noon and a no-go at night. Position lights are the classic example.",
      src: "14 CFR 91.205(b)-(c)",
      oral: [
        { id: "equip-oral",
          q: "Where do you find the equipment required for VFR flight?",
          a: "91.205, with day VFR in paragraph (b) and night in paragraph (c). I also check the airplane's own equipment list or Kinds of Operations list, and any ADs." } ] },

    { id: "flaps", name: "FLAPS", acs: "PA.I.B.K3", weak: false,
      learn: "Night adds FLAPS: Fuses, Landing light, Anticollision, Position lights, Source of power.",
      more: "Night needs all the day equipment plus FLAPS. Two details get missed. The landing light is only required if the flight is for hire. The spare fuses must be where the pilot can reach them in flight.",
      src: "14 CFR 91.205(c)",
      oral: [
        { id: "flaps-oral",
          q: "What does night VFR add to your day equipment?",
          a: "FLAPS: spare Fuses I can reach in flight, a Landing light if for hire, Anticollision lights, Position lights, and a Source of electrical power for installed equipment." } ] },

    { id: "tomato", name: "TOMATO FLAMES", acs: "PA.I.B.K3", weak: false,
      learn: "A TOMATO FLAMES covers the main day VFR equipment. Learn it in chunks.",
      more: "Three small groups are easier than one long list. Engine: tachometer, oil pressure, oil temperature, and temperature or manifold pressure where they apply. Flying: airspeed, altimeter, compass. The rest: fuel gauges, landing gear indicator, safety belts, anticollision lights and ELT. Some depend on the airplane, so read the exact words below.",
      src: "14 CFR 91.205(b)",
      oral: [
        { id: "tomato-oral",
          q: "Name the day VFR equipment you must have.",
          a: "A TOMATO FLAMES. Altimeter, Tachometer, Oil pressure, Manifold pressure, Airspeed, Temperature, Oil temperature. Fuel gauges, Landing gear indicator, Anticollision lights, Magnetic compass, ELT, Safety belts. Some depend on the airplane. Shoulder harnesses are also required by manufacture date." } ] },

    { id: "arrow", name: "ARROW", also: ["certloc", "expire"], acs: "PA.I.B.K1a", weak: false,
      learn: "ARROW lists the papers that go with the airplane.",
      more: "ARROW is the paperwork that stays with the airplane, not the pilot. The radio license is mainly for flights outside the United States. Operating limitations can be the flight manual, placards, or instrument markings. Weight and balance must be the current one for this exact airplane.",
      src: "14 CFR 91.203, 91.9; 47 CFR 87.18; AFH Ch. 2",
      oral: [
        { id: "arrow-oral1",
          q: "Show me the documents that must be in this airplane.",
          a: "ARROW. Airworthiness certificate, Registration, Radio license if flying internationally, Operating limitations (flight manual, markings, placards), and current Weight and balance." } ] },

    { id: "certloc", name: "Certificate spot", also: ["arrow"], acs: "PA.I.B.S1", weak: false,
      learn: "Display the airworthiness certificate at the cabin or cockpit entrance.",
      more: "Having it aboard isn't enough. It must be displayed at the cabin or cockpit entrance so passengers or crew can read it. The registration must be aboard too, but it doesn't have the same display rule.",
      src: "14 CFR 91.203(b)",
      oral: [
        { id: "certloc-oral",
          q: "Where is your airworthiness certificate, and why there?",
          a: "At the cabin or cockpit entrance. 91.203 says it must be displayed there so passengers or crew can read it." } ] },

    { id: "expire", name: "Registration", also: ["arrow"], acs: "PA.I.B.K1a", weak: false,
      learn: "Registration lasts seven years. A standard airworthiness certificate has no set date.",
      more: "Registration has a date: seven years after the last day of the month it was issued. A standard airworthiness certificate has no date. It stays good as long as the airplane is maintained under the rules and registered in the United States.",
      src: "14 CFR 47.40(a), 21.181(a)",
      oral: [
        { id: "expire-oral",
          q: "When do your registration and airworthiness certificates expire?",
          a: "Registration expires seven years after the last day of the month it was issued. The standard airworthiness certificate has no set date. It stays effective while the airplane is maintained under Parts 43 and 91 and registered in the U.S." } ] },

    { id: "who", name: "Who decides", also: ["ad"], acs: "PA.I.B.K1e", weak: false,
      learn: "Owner or operator keeps it airworthy. The PIC decides if it's safe today.",
      more: "Two people, two jobs. The owner or operator is primarily responsible for keeping the airplane airworthy, including ADs. The pilot in command decides whether it's safe to fly today, and must stop the flight if something unairworthy happens.",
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
      more: "An AD is a rule, so you must comply. An SAIB, a Special Airworthiness Information Bulletin, only gives information and advice. If an AD applies to your airplane and isn't done, the airplane can't legally fly.",
      src: "14 CFR 39.3, 39.7; FAA SAIB page",
      oral: [
        { id: "ad-oral1",
          q: "What is an Airworthiness Directive?",
          a: "A legally enforceable FAA rule for an aircraft, engine, propeller, or appliance. If one applies to my airplane, it must be complied with." },
        { id: "ad-oral2", src: "14 CFR 91.417(a)(2)(v)",
          q: "How do you know this airplane's ADs are done?",
          a: "The maintenance records must show the current status of each applicable AD: the AD number, revision date, how it was complied with, and when any recurring action is next due." } ] },

    { id: "permit", name: "Ferry permit", also: ["annual"], acs: "PA.I.B.K1d", weak: false,
      learn: "A special flight permit covers an unairworthy plane that can fly safely.",
      more: "People also call it a ferry permit. It's for an airplane that doesn't meet every requirement right now but can still fly safely. Common reasons are flying to a place for repairs or maintenance, or getting out of danger, like a storm. You ask the FAA first, then follow the limits on the permit.",
      src: "14 CFR 21.197(a)",
      oral: [
        { id: "permit-oral",
          q: "Your annual ran out and the mechanic is at another airport. Now what?",
          a: "I ask the FAA for a special flight permit, sometimes called a ferry permit. It's for an airplane that doesn't meet every requirement but can still fly safely, for things like getting to a repair base. Then I follow its limits." } ] },

    { id: "prevent", name: "DIY upkeep", acs: "PA.I.B.K2", weak: false,
      learn: "You may do listed preventive maintenance on a plane you own or operate.",
      more: "Part 43 has an actual list of what counts as preventive maintenance. If the job isn't on the list, a pilot can't do it alone. It has to be an airplane you own or operate. Then you write it down: the work, the date, your signature, certificate number and kind of certificate.",
      src: "14 CFR 43.3(g), 43.7(f), Part 43 App. A(c)",
      oral: [
        { id: "prevent-oral1",
          q: "What maintenance may you do yourself as a private pilot?",
          a: "Preventive maintenance listed in Part 43 Appendix A, paragraph (c), on an airplane I own or operate. Examples are tires, batteries, spark plugs, and light bulbs." },
        { id: "prevent-oral2", src: "14 CFR 43.9(a)",
          q: "You changed the battery yourself. What goes in the logbook?",
          a: "What I did, the date I finished, and my signature, certificate number, and kind of certificate. My signature approves it for return to service." } ] },

    /* ---------- Pilot Qualifications (ACS Area I, Task A) ---------- */
    { id: "review", name: "Flight review", also: ["pax"], acs: "PA.I.A.K1", weak: false,
      learn: "You need a flight review every 24 calendar months to act as PIC.",
      more: "You need one within 24 calendar months to act as pilot in command, even alone. It's at least 1 hour of ground and 1 hour of flight with an instructor. Passing a checkride for a new certificate or rating in that time counts instead. So your private checkride starts your first clock.",
      src: "14 CFR 61.56(c)",
      oral: [
        { id: "review-oral1", src: "14 CFR 61.56(a), (c)",
          q: "What does a flight review involve, and how often do you need one?",
          a: "Every 24 calendar months. At least 1 hour of ground training and 1 hour of flight training with an authorized instructor, who then endorses my logbook." },
        { id: "review-oral2", src: "14 CFR 61.56(d), (e)",
          q: "Is there any way to skip the flight review?",
          a: "Yes. Passing a checkride for a certificate or rating counts. So does finishing a phase of an FAA-sponsored pilot proficiency program. Either one has to be within the same 24 calendar months." } ] },

    { id: "med", name: "Medical", also: ["basic"], acs: "PA.I.A.K3", weak: true,
      learn: "A third-class medical lasts 60 calendar months, or 24 from age 40.",
      more: "What matters is your age on the day of the exam, not your age today. Under 40, a third-class lasts 60 calendar months. At 40 or older, 24. It ends on the last day of the month. A first or second-class medical lasts just as long when you're only using private privileges.",
      src: "14 CFR 61.23(d)(3)",
      oral: [
        { id: "med-oral1",
          q: "How long is your third-class medical good for?",
          a: "It depends on my age on the day of the exam. Under 40, it lasts 60 calendar months. At 40 or older, 24 calendar months. It runs through the last day of that month." },
        { id: "med-oral2", src: "14 CFR 61.23(a)(3), 61.23(d)",
          q: "What class of medical does a private pilot need?",
          a: "At least a third-class, unless I'm flying under BasicMed. A first-class or second-class works too. For private flying they last just as long as a third-class." } ] },

    { id: "pax", name: "Passengers", also: ["nightpax"], acs: "PA.I.A.K1", weak: false,
      learn: "Passengers need you to have 3 takeoffs and landings in 90 days.",
      more: "Three takeoffs and three landings in the last 90 days, as the only one on the controls, in the same category and class. It's 90 days, not calendar months. The rule protects passengers, so you can fly alone to get current. In a tailwheel airplane, the landings must be to a full stop.",
      src: "14 CFR 61.57(a)",
      oral: [
        { id: "pax-oral1",
          q: "What do you need before you can carry passengers during the day?",
          a: "Three takeoffs and three landings in the last 90 days, with me as the only one on the controls. They must be in the same category and class, and the same type if a type rating is required. In a tailwheel airplane, they must be to a full stop." },
        { id: "pax-oral2", src: "14 CFR 61.57(a)(1), (a)(2)",
          q: "You haven't flown in four months. Can you go fly alone?",
          a: "Yes, as long as my flight review and medical are good. The 90-day rule is about carrying people. I can go alone in the daytime and get my three takeoffs and landings." } ] },

    { id: "nightpax", name: "Night landings", also: ["pax"], acs: "PA.I.A.K1", weak: true,
      learn: "Night passengers need 3 takeoffs and 3 full-stop landings at night.",
      more: "This rule has its own meaning of night. For carrying passengers, it starts 1 hour after sunset and ends 1 hour before sunrise. The three landings must be to a full stop, in that time window. Touch-and-goes don't count.",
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
      more: "Three things: pilot certificate, photo ID and medical. They can be on you or where you can reach them in the airplane. With BasicMed, your driver's license stands in for the medical. If you move, you have 30 days to tell the FAA your new address.",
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
      more: "A private pilot can split costs but not make money. You must pay at least your equal share, and only fuel, oil, airport fees and rental can be split. Three people aboard means you pay at least one third. A work trip is allowed if the flying is only incidental to the job and you aren't carrying people or property for pay.",
      src: "14 CFR 61.113(a), (c)",
      oral: [
        { id: "pay-oral1",
          q: "Can your passengers chip in for the flight?",
          a: "Yes, but I have to pay at least my equal share. We can only split fuel, oil, airport fees, and rental fees." },
        { id: "pay-oral2", src: "14 CFR 61.113(b)",
          q: "Can you ever be paid for a flight as a private pilot?",
          a: "Only in narrow cases. One is a business trip, if the flying is only incidental to my job and I'm not carrying passengers or property for pay." } ] },

    { id: "endorse", name: "Endorsements", also: ["newplane"], acs: "PA.I.A.K2", weak: false,
      learn: "Over 200 horsepower needs a one-time high-performance endorsement.",
      more: "High performance means an engine of more than 200 horsepower. Exactly 200 doesn't count. Complex is a different endorsement: retractable gear, flaps and a controllable propeller. Both are one-time logbook endorsements that don't expire.",
      src: "14 CFR 61.31(f)",
      oral: [
        { id: "endorse-oral1",
          q: "What makes an airplane high performance, and what do you need to fly it?",
          a: "An engine of more than 200 horsepower. I need ground and flight training and a one-time logbook endorsement from an instructor." },
        { id: "endorse-oral2", src: "14 CFR 61.1(b), 61.31(e)",
          q: "What is a complex airplane?",
          a: "For land airplanes: retractable landing gear, flaps, and a controllable pitch propeller. It also takes training and a one-time endorsement." } ] },

    { id: "sick", name: "Fit to fly", also: ["med"], acs: "PA.I.A.K3", weak: false,
      learn: "A medical condition can ground you even with a current medical certificate.",
      more: "A medical certificate says you were fit on exam day. If you know, or have reason to know, about a condition or medicine that would keep you from qualifying, you can't act as pilot in command. It doesn't matter what date is on the certificate.",
      src: "14 CFR 61.53(a)",
      oral: [
        { id: "sick-oral",
          q: "Your medical is current, but you start a new medicine. Can you fly?",
          a: "Not until I know. If the condition or the medicine means I couldn't meet the medical standards, I can't act as pilot in command, no matter what date is on the certificate. I'd ask my aviation medical examiner." } ] },

    { id: "basic", name: "BasicMed", also: ["med"], acs: "PA.I.A.K5", weak: false,
      learn: "BasicMed needs a course every 24 calendar months, an exam every 48.",
      more: "BasicMed lets you keep flying without renewing your FAA medical. It isn't a way to skip your first one. You must have held an FAA medical at some point after July 14, 2006. That date is written into the rule and never moves. The medical can be expired, but it can't have been suspended or revoked. After that: a driver's license, a course every 24 calendar months, and a doctor's exam every 48.",
      src: "14 CFR 61.23(c)(3)",
      oral: [
        { id: "basic-oral1",
          q: "What does it take to fly under BasicMed?",
          a: "A U.S. driver's license, and an FAA medical held at some point after July 14, 2006. Then an online medical course every 24 calendar months, and an exam by a state-licensed physician every 48 calendar months." },
        { id: "basic-oral2", src: "14 CFR 61.113(i)",
          q: "What are the limits when you fly under BasicMed?",
          a: "An airplane authorized for no more than 7 occupants and 12,500 pounds, with no more than 6 passengers. No higher than 18,000 feet MSL, no faster than 250 knots indicated, and inside the United States unless the other country allows it." } ] },

    { id: "logbook", name: "Logbook", also: ["pax"], acs: "PA.I.A.K1", weak: false,
      learn: "Log the training and currency you need. You needn't carry your logbook.",
      more: "You only have to log what you use: training and experience for a certificate or rating, a flight review, and the flights that keep you current. An unlogged landing doesn't count toward carrying passengers. As a private pilot you don't have to carry your logbook, but you must show it if the FAA asks.",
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
      more: "Current is about the calendar: you met the FAA's minimums. Proficient is about skill: you can handle what you expect today. Three calm landings two months ago make you current. They don't make you ready for a gusty crosswind.",
      src: "FAA-H-8083-2A Ch. 3",
      oral: [
        { id: "ready-oral",
          q: "What's the difference between being current and being proficient?",
          a: "Current means I've met the FAA's minimums, like three landings in 90 days. Proficient means I can really handle the conditions I expect today. I can be current and still not be ready." } ] },

    { id: "newplane", name: "New airplane", also: ["endorse"], acs: "PA.I.A.R2", weak: false,
      learn: "Unfamiliar airplanes and avionics are a risk, even when you're legal.",
      more: "Nothing illegal here, just risk. Things you haven't used before take your attention when you need it most. The FAA suggests raising your personal limits in an unfamiliar airplane, and changing one new thing at a time is a good habit.",
      src: "FAA-H-8083-2A Ch. 2, 3",
      oral: [
        { id: "newplane-oral",
          q: "You're about to rent an airplane with avionics you've never used. What do you do?",
          a: "I treat it as a real risk. I'd study the handbook and avionics guide, fly with an instructor who knows it, and stick to easy conditions until I can use it without staring inside." } ] },

    /* ---------- weather, ACS Area I Task C ---------- */
    { id: "ceiling", name: "Ceiling", also: ["height", "cats"], acs: "PA.I.C.K2a", weak: true, learn: "A ceiling is the lowest broken or overcast layer.",
      more: "Read the sky from left to right and stop at the first BKN, OVC or VV. That's the ceiling. FEW and SCT never count, because at least half the sky is still open. VV appears when fog or something else hides the whole sky.", src: "Aviation Weather Handbook 24.4.3.9",
      oral: [
        { id: "ceiling-oral1", q: "What counts as a ceiling?", a: "The lowest broken or overcast layer. If the sky is totally hidden, like in fog, the vertical visibility is the ceiling. Few and scattered layers don't count." },
        { id: "ceiling-oral2", q: "Read this sky for me: SCT015 BKN028 OVC050. What's the ceiling?", a: "2,800 feet above the ground. The broken layer is the lowest one that counts. The scattered layer at 1,500 isn't a ceiling." } ] },
    { id: "height", name: "Cloud heights", also: ["ceiling"], acs: "PA.I.C.K2a", learn: "METAR cloud heights are above the ground, in hundreds of feet.",
      more: "The number is in hundreds of feet above the ground at that airport: 012 is 1,200 feet. Your altimeter shows feet above sea level. To know what it will read at the cloud base, add the airport's elevation.", src: "Aviation Weather Handbook 24.4.3.9",
      oral: [
        { id: "height-oral1", q: "Are cloud heights in a METAR above the ground or above sea level?", a: "Above the ground, in hundreds of feet. My altimeter reads above sea level, so I add the field elevation to compare them." } ] },
    { id: "vismin", name: "Class D weather", also: ["ceiling", "svfr"], acs: "PA.I.C.R1", weak: true, learn: "VFR in Class D needs 3 miles and a 1,000-foot ceiling.",
      more: "Around a Class D airport you need both numbers: at least 3 miles visibility and at least a 1,000-foot ceiling. One good number doesn't fix a bad one. ATC can sometimes give a special VFR clearance below that. You also have to keep your distance from clouds.", src: "14 CFR 91.155(c), (d)",
      oral: [
        { id: "vismin-oral1", q: "What weather do you need to take off VFR from a Class D airport?", a: "At least 3 statute miles of ground visibility, and a ceiling of at least 1,000 feet to fly beneath it. The exception is a special VFR clearance." } ] },
    { id: "cats", name: "Flight categories", also: ["ceiling", "vismin"], acs: "PA.I.C.R1", learn: "Marginal VFR is a 1,000 to 3,000 foot ceiling, or 3 to 5 miles.",
      more: "The worse number wins. A 10-mile day with an 800-foot ceiling is IFR. Marginal VFR is 1,000 to 3,000 feet, or 3 to 5 miles. VFR needs both: above 3,000 feet and more than 5 miles.", src: "AIM 7-1-7; FAA-H-8083-2A Fig. 2-1",
      oral: [
        { id: "cats-oral1", q: "What is marginal VFR?", a: "A ceiling of 1,000 to 3,000 feet, or visibility of 3 to 5 miles, or both. It can be legal and still be a poor idea for me." } ] },
    { id: "wxwind", name: "METAR wind", acs: "PA.I.C.K2a", weak: true, learn: "METAR wind is where it blows from, in true degrees.",
      more: "The first three digits are where the wind comes from. The next two are the speed in knots. G is the gust. If you read it, it's true north. If you hear it on the ATIS or AWOS, it's magnetic, like your runway numbers.", src: "Aviation Weather Handbook 24.4.3.5; AIM 7-1-10",
      oral: [
        { id: "wxwind-oral1", q: "Read this wind: 22015G25KT. Is it true or magnetic?", a: "From 220 degrees at 15 knots, gusting to 25. It's true north in a printed METAR. The ATIS and AWOS voice give magnetic." } ] },
    { id: "codes", name: "Weather codes", also: ["taf"], acs: "PA.I.C.K2a", weak: true, learn: "BR is mist, FG is fog, RA is rain, TS is thunderstorm.",
      more: "Learn the building blocks. RA rain, SN snow, DZ drizzle, FG fog, BR mist, HZ haze, TS thunderstorm, SH showers, FZ freezing. A plus sign is heavy, a minus sign is light, nothing is moderate. VC means 5 to 10 miles from the airport.", src: "Aviation Weather Handbook 24.4.3.8",
      oral: [
        { id: "codes-oral1", q: "What does +TSRA BR mean in a METAR?", a: "A thunderstorm with heavy rain, and mist. The plus sign means heavy, a minus sign means light, and no sign means moderate." } ] },
    { id: "zulu", name: "Zulu time", also: ["eta"], acs: "PA.I.C.K2a", learn: "Weather reports use Zulu time. Texas is 6 hours behind in winter.",
      more: "The first two digits are the day of the month, the next four are the time. Zulu is one clock for the whole world. In Texas, subtract 6 hours in winter and 5 hours during daylight time.", src: "Aviation Weather Handbook 24.4.3.3; AIM 4-2-12",
      oral: [
        { id: "zulu-oral1", q: "A METAR is stamped 121855Z. When was it taken?", a: "The 12th of the month at 1855 Zulu. In Central Standard Time that's 6 hours earlier, 12:55 PM." } ] },
    { id: "spread", name: "Fog warning", also: ["fogs"], acs: "PA.I.C.K3j", weak: true, learn: "When temperature and dewpoint are close, expect fog.",
      more: "Dewpoint is how cool the air must get before its water starts to turn into droplets. When the two numbers meet, you get fog or low cloud. Fog seldom forms when they're more than 2 degrees Celsius apart. Evenings are the time to watch, because the air is cooling.", src: "Aviation Weather Handbook 18.1.1",
      oral: [
        { id: "spread-oral1", q: "The METAR shows 14/13 at sunset. Why do you care?", a: "Temperature and dewpoint are nearly the same, so fog may form as the air cools tonight. Fog seldom forms when the spread is more than 2 degrees Celsius." } ] },
    { id: "taf", name: "TAF: FM", also: ["tempo", "codes"], acs: "PA.I.C.K2c", weak: true, learn: "FM means all the weather after it replaces what came before.",
      more: "FM means “from.” It's a full reset: wind, visibility, weather and clouds all start over at that time. The six digits are the day, then the Zulu time. To use a TAF, find the last FM before you land. That line is your weather.", src: "Aviation Weather Handbook 27.4.2.10.1",
      oral: [
        { id: "taf-oral1", q: "What does FM151800 mean in a TAF?", a: "From the 15th at 1800 Zulu, the prevailing weather changes quickly. Everything after it replaces the forecast before it." },
        { id: "taf-oral2", q: "What area and time does a TAF cover?", a: "One airport, usually for 24 or 30 hours. The valid period is in the first line, like 1512/1612. They're issued four times a day." } ] },
    { id: "tempo", name: "TAF: TEMPO", also: ["taf"], acs: "PA.I.C.K2c", weak: true, learn: "TEMPO means brief changes, an hour or less each time.",
      more: "TEMPO is a visitor. It's more likely than not to show up, but stays an hour or less each time. PROB30 is a 30 percent chance of storms or other precipitation in that window. Both sit on top of the main forecast. They don't replace it like FM does.", src: "Aviation Weather Handbook 27.4.2.10.2, 27.4.2.10.3",
      oral: [
        { id: "tempo-oral1", q: "What's the difference between TEMPO and PROB30 in a TAF?", a: "TEMPO is a temporary change, more than 50 percent likely, lasting an hour or less each time. PROB30 is a 30 percent chance of storms or precipitation." } ] },
    { id: "fb", name: "Winds aloft", acs: "PA.I.C.K2e", learn: "Winds aloft give true direction, speed, then temperature.",
      more: "Take 2130-06. The first two digits are the direction in tens: 210 degrees true. The next two are the speed: 30 knots. The last part is Celsius: minus 6. 9900 means light and variable. There's no temperature given close to the ground.", src: "Aviation Weather Handbook 27.2.1.1.1",
      oral: [
        { id: "fb-oral1", q: "Winds aloft say 2425+08 at 6,000 feet. Read it.", a: "From 240 degrees true at 25 knots, plus 8 degrees Celsius. 9900 would mean light and variable." } ] },
    { id: "airmet", name: "AIRMET", also: ["sigmet", "conv"], acs: "PA.I.C.K2g", weak: true, learn: "AIRMETs: Sierra for low visibility, Tango for turbulence, Zulu for ice.",
      more: "Sierra, Tango, Zulu. Sierra: you can't see (IFR conditions and hidden mountains). Tango: turbulence, plus surface winds over 30 knots. Zulu: icing and freezing levels. These are moderate hazards, which matter most to small airplanes and VFR pilots. Step up from AIRMET and you get a SIGMET.", src: "AIM 7-1-6",
      oral: [
        { id: "airmet-oral1", q: "What are the three AIRMETs, and what does each cover?", a: "Sierra: IFR conditions and mountains hidden by weather. Tango: moderate turbulence and surface winds over 30 knots. Zulu: moderate icing and freezing levels." },
        { id: "airmet-oral2", q: "Who should care about AIRMETs?", a: "Every pilot, but especially VFR pilots in light airplanes. They cover hazards below SIGMET strength." } ] },
    { id: "sigmet", name: "SIGMET", also: ["airmet", "conv"], acs: "PA.I.C.K2g", weak: true, learn: "A SIGMET warns of severe icing or turbulence without thunderstorms.",
      more: "Think of steps. AIRMET is moderate. SIGMET is severe, but not from thunderstorms: severe icing, severe turbulence, big dust storms, volcanic ash. Convective SIGMET is for dangerous thunderstorms. A SIGMET matters to every airplane, not just small ones.", src: "AIM 7-1-6",
      oral: [
        { id: "sigmet-oral1", q: "What gets a SIGMET issued?", a: "Severe icing or severe turbulence not from thunderstorms, dust storms that drop visibility below 3 miles, and volcanic ash." },
        { id: "sigmet-oral2", q: "AIRMET, SIGMET, Convective SIGMET. Tell me the difference.", a: "AIRMET: moderate hazards that matter most to light airplanes. SIGMET: severe hazards without thunderstorms. Convective SIGMET: dangerous thunderstorms." } ] },
    { id: "conv", name: "Convective SIGMET", also: ["sigmet", "airmet"], acs: "PA.I.C.K2g", weak: true, learn: "A Convective SIGMET is about dangerous thunderstorms.",
      more: "Convective means thunderstorms. One comes out for tornadoes, lines of storms, storms hidden in other clouds, heavy storms over a big area, 50-knot surface winds or three-quarter inch hail. Even if it doesn't say so, it always implies severe turbulence, severe icing and low-level wind shear.", src: "AIM 7-1-6",
      oral: [
        { id: "conv-oral1", q: "What does a Convective SIGMET tell you?", a: "Tornadoes, lines of storms, embedded storms, heavy storms over a large area, 50-knot surface winds, or three-quarter inch hail. It also implies severe turbulence, severe icing and low-level wind shear." } ] },
    { id: "pirep", name: "Pilot reports", acs: "PA.I.C.K2a", learn: "A UUA is an urgent pilot report. A UA is routine.",
      more: "A pilot report comes from someone who is actually up there. UUA is urgent and UA is routine. Good news is useful too: it helps other pilots, and helps forecasters check their forecast.", src: "Aviation Weather Handbook 24.5.1",
      oral: [
        { id: "pirep-oral1", q: "What makes a pilot report urgent?", a: "Things like tornadoes, severe turbulence, severe icing, hail, low-level wind shear or volcanic ash. Urgent ones are coded UUA, routine ones UA." } ] },
    { id: "brief", name: "Weather briefings", acs: "PA.I.C.K1", learn: "Leaving in 6 hours or more? Ask for an outlook briefing.",
      more: "Standard: the full story, when you've had nothing yet. Abbreviated: just the updates, or one or two items. Outlook: when you leave in six hours or more. After an outlook, get a standard or abbreviated one before you go.", src: "AIM 7-1-5",
      oral: [
        { id: "brief-oral1", q: "What are the three types of weather briefing?", a: "Standard is the full briefing. Abbreviated updates one I already have, or gives a few items. Outlook is for departures six or more hours away." },
        { id: "brief-oral2", q: "Where do you get your weather?", a: "From Flight Service at 1800wxbrief.com or 1-800-WX-BRIEF, and the National Weather Service at aviationweather.gov." } ] },
    { id: "outlook", name: "Storm outlook", also: ["conv"], acs: "PA.I.C.K2f", learn: "The Convective Outlook shows storm risk up to 8 days out.",
      more: "This is a planning tool. It shows where thunderstorms may happen over the next eight days, and how likely severe ones are. For storms happening now, use a Convective SIGMET.", src: "Aviation Weather Handbook 27.17.1",
      oral: [
        { id: "outlook-oral1", q: "What is a Convective Outlook?", a: "A forecast of general and severe thunderstorm risk for the next eight days. I use it for planning, not for dodging storms." } ] },
    { id: "storm20", name: "Storm distance", also: ["micro", "stages"], acs: "PA.I.C.K3h", weak: true, learn: "Stay at least 20 miles from a severe thunderstorm.",
      more: "Hail and rough air can reach far outside the cloud you see. So give any severe storm at least 20 miles, more so under the anvil. Don't fly under a storm, even if you can see through to the other side.", src: "AIM 7-1-27",
      oral: [
        { id: "storm20-oral1", q: "How far do you stay from a severe thunderstorm, and why?", a: "At least 20 miles. Hail and hazardous turbulence can reach far outside the cloud. I also don't fly under the anvil." } ] },
    { id: "lift", name: "Storm recipe", also: ["stable"], acs: "PA.I.C.K3h", learn: "Thunderstorms need moisture, unstable air and something to lift it.",
      more: "Three ingredients: moisture, unstable air, and something to push the air up. A front, rising ground or a sea breeze can do the pushing. Take one away and storms don't form.", src: "Aviation Weather Handbook 22.2",
      oral: [
        { id: "lift-oral1", q: "What three things does a thunderstorm need?", a: "Enough water vapor, unstable air, and a lifting force such as a front." } ] },
    { id: "stages", name: "Storm stages", also: ["lift"], acs: "PA.I.C.K3h", learn: "Rain reaching the ground means a mature storm, the dangerous stage.",
      more: "Towering cumulus: strong air going up. Mature: rain reaches the ground, with air going up and down side by side. That's when the hazards peak. Dissipating: mostly air going down as the storm dies. A single cell usually lasts about 30 minutes.", src: "Aviation Weather Handbook 22.3",
      oral: [
        { id: "stages-oral1", q: "Name the three stages of a thunderstorm.", a: "Towering cumulus, with strong updrafts. Mature, when rain reaches the ground and the hazards peak. Dissipating, mostly downdrafts." } ] },
    { id: "micro", name: "Microbursts", also: ["storm20"], acs: "PA.I.C.K3h", learn: "A microburst is a short, violent downdraft that spreads out.",
      more: "Air slams down, hits the ground and spreads out. An airplane flying through first gets a headwind, then loses it, all while sinking. Look for a heavy rain shaft, or streaks of rain that dry up over a ring of blowing dust. Most are over in 5 to 15 minutes, so waiting works.", src: "Aviation Weather Handbook 22.7.3",
      oral: [
        { id: "micro-oral1", q: "What is a microburst, and what might you see?", a: "A small, intense downdraft that spreads out at the ground and lasts about 5 to 15 minutes. I might see a heavy rain shaft, virga or a ring of blowing dust." } ] },
    { id: "radar", name: "Old radar", also: ["storm20"], acs: "PA.I.C.K4", weak: true, learn: "Tablet radar can be 15 to 20 minutes older than it says.",
      more: "The picture is built from several radars, so it's already old when you see it. If the screen says 2 minutes old, the weather in it could be 15 to 20 minutes older than that. Use it to plan a wide path around all of the storms, never to find a gap.", src: "AIM 7-1-27",
      oral: [
        { id: "radar-oral1", q: "Can you use the weather radar on your tablet to pick through storms?", a: "No. It shows where the weather was, and may be 15 to 20 minutes older than the display says. I use it to go around the whole area." } ] },
    { id: "ice", name: "Icing", also: ["frost"], acs: "PA.I.C.K3i", weak: true, learn: "Ice needs liquid water and air below freezing.",
      more: "You need two things at once: liquid water you fly through, and air below freezing. Take one away and the ice stops building. Rime is rough and milky. Clear ice is glossy, spreads, is harder to see, and is the more dangerous one.", src: "Aviation Weather Handbook 20.3",
      oral: [
        { id: "ice-oral1", q: "When do you expect structural icing?", a: "Flying through liquid water, like clouds or rain, when it's below freezing. The way out is to leave the wet air or find warmer air." },
        { id: "ice-oral2", q: "What's the difference between rime and clear ice?", a: "Rime is rough and milky, from small drops that freeze at once. Clear is glossy, from large drops that freeze slowly. Clear is more hazardous." } ] },
    { id: "frost", name: "Frost", also: ["ice"], acs: "PA.I.C.K3k", weak: true, learn: "Frost as thin as sandpaper can cut lift 30 percent.",
      more: "Thin frost doesn't look like much, but it's rough, and that matters on a wing. A layer like coarse sandpaper can cut lift by 30 percent and raise drag up to 40 percent. Clean it all off before you fly.", src: "Aviation Weather Handbook 20.3.10",
      oral: [
        { id: "frost-oral1", q: "There's thin frost on the wing. Can you go?", a: "No, I remove it first. Frost no rougher than coarse sandpaper can cut lift by 30 percent and raise drag up to 40 percent." } ] },
    { id: "fronts", name: "Fronts", acs: "PA.I.C.K3e", learn: "Cold fronts move fast with showers. Warm fronts bring low clouds.",
      more: "A cold front is a snowplow. It's fast and steep, so it makes a narrow band of showers or storms, then often clears. A warm front is a slow ramp. It slides up gently, so it makes wide, low clouds, steady rain and poor visibility.", src: "Aviation Weather Handbook 11.3",
      oral: [
        { id: "fronts-oral1", q: "How does cold front weather differ from warm front weather?", a: "Cold fronts move faster and often bring a narrow band of showers and storms, then clearing and gusty wind. Warm fronts bring wide layers of cloud, steady precipitation and poor visibility." } ] },
    { id: "stable", name: "Stable air", also: ["lift"], acs: "PA.I.C.K3a", learn: "Stable air is smooth but hazy. Unstable air is bumpy but clear.",
      more: "Stable air doesn't want to move up or down. That's smooth, but haze and smoke get trapped, so you can't see well. Unstable air rises. That means puffy clouds, showers and bumps, but it clears the haze.", src: "PHAK Ch. 12",
      oral: [
        { id: "stable-oral1", q: "How can you tell stable air from unstable air?", a: "Stable: flat clouds, fog and poor visibility. Unstable: puffy clouds, showers, turbulence and good visibility." } ] },
    { id: "fogs", name: "Kinds of fog", also: ["spread"], acs: "PA.I.C.K3j", learn: "Radiation fog forms on clear, calm nights over land.",
      more: "Radiation fog: the ground cools on a clear, calm night and chills the air above it. It usually burns off in the morning. Advection fog: moist air moves over a colder surface, like Gulf air over cold Texas ground. It can come any time and hang on much longer.", src: "Aviation Weather Handbook 18.1.1.1",
      oral: [
        { id: "fogs-oral1", q: "How do radiation fog and advection fog differ?", a: "Radiation fog forms over land on clear nights with light wind. Advection fog forms when moist air moves over a colder surface. It can arrive any time and last longer." } ] },
    { id: "isobars", name: "Surface chart", acs: "PA.I.C.K2b", learn: "Isobars packed close together mean strong wind.",
      more: "Isobars connect places with the same pressure. Close together means pressure changes quickly, so the wind is strong. Far apart means light wind. The chart also shows highs, lows and fronts, so it's good for the big picture.", src: "PHAK Ch. 12; Aviation Weather Handbook 25.2.3",
      oral: [
        { id: "isobars-oral1", q: "What does a surface analysis chart show you?", a: "Pressure lines called isobars, highs and lows, and fronts. Isobars close together mean strong wind. It shows what was observed, not a forecast." } ] },
    { id: "gfa", name: "GFA tool", also: ["taf"], acs: "PA.I.C.K2d", learn: "The GFA is one map for clouds, visibility, ice, wind and storms.",
      more: "It's on aviationweather.gov. You slide through time to see weather now and in the next hours: clouds, flight category, rain, icing, turbulence and wind. One warning: you can turn layers off, and that can hide a hazard on your route.", src: "Aviation Weather Handbook 28.2",
      oral: [
        { id: "gfa-oral1", q: "What is the GFA?", a: "Graphical Forecasts for Aviation, on aviationweather.gov. One map of observations and forecasts, like clouds, flight category, icing, turbulence and wind." } ] },
    { id: "must", name: "Required weather", also: ["brief"], acs: "PA.I.C.K1", learn: "Leaving the airport area? Weather reports and forecasts are required.",
      more: "The rule says to know all available information about the flight. For any flight away from the airport area it names weather reports and forecasts, fuel, alternatives and known traffic delays. For every flight, even around the pattern, you need runway lengths and takeoff and landing distances.", src: "14 CFR 91.103(a)",
      oral: [
        { id: "must-oral1", q: "Does a regulation make you check the weather?", a: "Yes, 91.103. For any flight not in the vicinity of an airport, preflight must include weather reports and forecasts." } ] },
    { id: "mins", name: "Your own limits", acs: "PA.I.C.R1b", learn: "Set weather limits stricter than the law, and keep them.",
      more: "The law sets the lowest number for everyone. You set yours for you, today, in this airplane. Pick the numbers calmly at home. The FAA says not to change them to finish a particular flight.", src: "FAA-H-8083-2A Ch. 2",
      oral: [
        { id: "mins-oral1", q: "What are personal minimums?", a: "My own limits, stricter than the rules, based on my experience. I set them before the trip, not while looking at the weather." } ] },
    { id: "vnr", name: "VFR not advised", also: ["brief"], acs: "PA.I.C.R2", learn: "“VFR flight not recommended” is advice. You decide.",
      more: "The briefer says this when VFR flight looks doubtful. It's a recommendation, not an order, and the final decision is the pilot's. Treat it as a strong hint. Ask which weather, where, and when it might improve.", src: "AIM 7-1-5",
      oral: [
        { id: "vnr-oral1", q: "The briefer says VFR flight not recommended. What do you do?", a: "It's advice, and the decision is mine. I'd find out which weather caused it, and would normally wait." } ] },
    { id: "wave", name: "Mountain waves", acs: "PA.I.C.K3b", learn: "Strong wind over mountains can hide severe turbulence downwind.",
      more: "When strong wind hits a mountain and the air is stable, it makes waves on the far side, like water over a rock. Under those waves you can get a rotor, with severe to extreme turbulence. A rotor cloud can look like a harmless puffy cloud.", src: "Aviation Weather Handbook 16.2",
      oral: [
        { id: "wave-oral1", q: "What's the danger of strong wind across a mountain ridge?", a: "Mountain waves, and rotors on the downwind side. Rotors can hold severe to extreme turbulence." } ] },
    { id: "vfrfuel", name: "VFR fuel reserve", also: ["gallons"], acs: "PA.I.D.K3c", weak: true, learn: "VFR fuel reserve: 30 minutes by day, 45 minutes at night.",
      more: "Plan enough fuel to reach your first landing, then keep flying for 30 minutes by day or 45 at night. Count wind and forecast weather, and use normal cruising speed. This is the legal minimum to begin the flight. Many pilots plan for more, and you can too.", src: "14 CFR 91.151(a)",
      oral: [
        { id: "vfrfuel-oral1", q: "What fuel must you have for a VFR flight?", a: "Enough to reach the first intended landing, considering wind and forecast weather. Then 30 more minutes by day, or 45 at night, at normal cruising speed." },
        { id: "vfrfuel-oral2", q: "You plan to land after dark. How much reserve do you need?", a: "At night the rule is 45 minutes past the first point of intended landing, at normal cruising speed. By day it's 30." } ] },
    { id: "gallons", name: "Fuel math", also: ["vfrfuel"], acs: "PA.I.D.K3c", learn: "Fuel needed: hours times gallons per hour. Then add the reserve.",
      more: "Two steps. First, how long: distance divided by groundspeed. Then hours times gallons per hour. The gallons-per-hour number comes from your airplane's own handbook. Work it backwards too: usable gallons divided by gallons per hour tells you how long you can fly. The numbers in these questions are made up, not your airplane's.", src: "PHAK Ch. 16",
      oral: [
        { id: "gallons-oral1", q: "The examiner says you have 30 usable gallons and burn 10 an hour. How long can you fly?", a: "30 divided by 10 is 3 hours. Take off the reserve: 2 hours 30 minutes by day, 2 hours 15 minutes at night." } ] },
    { id: "speed", name: "Time and distance", also: ["gs"], acs: "PA.I.D.K3a", learn: "Time equals distance divided by groundspeed.",
      more: "One formula does it all. Time is distance divided by groundspeed. Distance is groundspeed times time. Groundspeed is distance divided by time, which is how you check yourself between two checkpoints. Use nautical miles with knots. For the leftover part of an hour, multiply by 60 to get minutes.", src: "PHAK Ch. 16",
      oral: [
        { id: "speed-oral1", q: "How do you work out how long a leg will take?", a: "Distance divided by groundspeed. 210 nautical miles at 140 knots is 1.5 hours, or 1 hour 30 minutes." } ] },
    { id: "gs", name: "Groundspeed", also: ["speed"], acs: "PA.I.D.K3a", learn: "Groundspeed is true airspeed plus or minus the wind.",
      more: "True airspeed is how fast you move through the air. Groundspeed is how fast you move over the ground. With no wind, they're the same. A tailwind adds and a headwind takes away. Groundspeed decides how long the trip takes, so a headwind also means more fuel.", src: "PHAK Ch. 16",
      oral: [
        { id: "gs-oral1", q: "What's the difference between true airspeed and groundspeed?", a: "True airspeed is your speed through the air. Groundspeed is your speed over the ground, after wind. With no wind they're equal." } ] },
    { id: "headings", name: "True to compass", also: ["vardev"], acs: "PA.I.D.K3a", learn: "True course, then wind, then variation, then deviation.",
      more: "Start with the line on the chart: true course. Correct for wind and you have true heading. Correct for variation and you have magnetic heading. Correct for deviation and you have compass heading, the one you fly. A memory trick: TV Makes Dull Company, for true, variation, magnetic, deviation, compass.", src: "PHAK Ch. 16",
      oral: [
        { id: "headings-oral1", q: "Take me from the line on your chart to the heading you'll fly.", a: "Measure true course. Correct for wind to get true heading. Correct for variation to get magnetic heading. Correct for deviation to get compass heading." } ] },
    { id: "vardev", name: "Variation and deviation", also: ["headings"], acs: "PA.I.D.K3a", learn: "Variation is the Earth's error. Deviation is your airplane's error.",
      more: "Variation is the angle between true north and magnetic north. It depends on where you are, and the magenta isogonic lines on the chart show it. East is least, so subtract. West is best, so add. Deviation comes from magnetic things in your own airplane. The small card near the compass shows it.", src: "PHAK Ch. 16",
      oral: [
        { id: "vardev-oral1", q: "What's the difference between variation and deviation?", a: "Variation is the angle between true and magnetic north, and it's on the chart. Deviation is compass error from your own airplane, and it's on the compass card." } ] },
    { id: "eta", name: "Arrival time in Zulu", also: ["zulu"], acs: "PA.I.D.K3b", learn: "Arrival time: takeoff time plus flight time, then change to Zulu.",
      more: "Add the flight time first, then change to Zulu. In Texas add 6 hours in winter and 5 during daylight time. Leave at 1 PM in January for a 1:30 flight: you land at 2:30 PM, or 2030Z. Check that number against the forecast where you land.", src: "AIM 4-2-12",
      oral: [
        { id: "eta-oral1", q: "It's January. You leave at 1 PM Central for a 1:30 flight. When do you land, in Zulu?", a: "2:30 PM Central Standard Time. Add 6 hours: 2030 Zulu." } ] },
    { id: "cruise", name: "VFR cruising altitudes", also: ["minalt"], acs: "PA.I.D.K2", learn: "Eastbound: odd thousands plus 500. Westbound: even thousands plus 500.",
      more: "It keeps opposite traffic apart. Magnetic course 0 through 179: odd thousands plus 500, like 3,500 or 5,500. Course 180 through 359: even plus 500, like 4,500 or 6,500. It applies in level cruise more than 3,000 feet above the ground. Notice it's magnetic course, not heading.", src: "14 CFR 91.159(a)",
      oral: [
        { id: "cruise-oral1", q: "You're flying VFR on a magnetic course of 270. What altitudes can you cruise at?", a: "Even thousands plus 500, like 4,500 or 6,500. The rule applies more than 3,000 feet above the surface." },
        { id: "cruise-oral2", q: "When does the VFR cruising altitude rule apply?", a: "In level cruise more than 3,000 feet above the surface. It uses magnetic course: 0 to 179 is odd plus 500, 180 to 359 is even plus 500." } ] },
    { id: "minalt", name: "Minimum safe altitudes", also: ["cruise"], acs: "PA.I.D.K2", learn: "Over a city: 1,000 feet above the highest obstacle within 2,000 feet.",
      more: "Three layers. Anywhere: high enough that, if the engine quits, you can land without endangering people or property below. Over a city, town or crowd: 1,000 feet above the highest obstacle within 2,000 feet of you. Elsewhere: 500 feet above the ground. Over water or empty country: 500 feet from any person, vessel, vehicle or structure. Takeoff and landing are excepted.", src: "14 CFR 91.119(a), (b), (c)",
      oral: [
        { id: "minalt-oral1", q: "What are the minimum safe altitudes?", a: "Anywhere: high enough for a safe emergency landing. Congested areas: 1,000 feet above the highest obstacle within 2,000 feet. Elsewhere: 500 feet above the surface." },
        { id: "minalt-oral2", q: "How low can you fly over open water or empty country?", a: "No closer than 500 feet to any person, vessel, vehicle or structure. And always high enough to land safely if the engine quits." } ] },
    { id: "pilotage", name: "Finding your way", acs: "PA.I.D.K1", learn: "Pilotage is by landmarks. Dead reckoning is by math.",
      more: "Pilotage means looking outside and matching landmarks to the chart. Dead reckoning means figuring heading and time from airspeed, distance and wind. Use them together: the math tells you when to look, and the landmark tells you if the math was right. Pick big checkpoints that something else confirms, like a lake beside a highway.", src: "PHAK Ch. 16",
      oral: [
        { id: "pilotage-oral1", q: "What's the difference between pilotage and dead reckoning?", a: "Pilotage is navigating by landmarks. Dead reckoning uses time, airspeed, distance and direction, corrected for wind. Pilots usually use both together." } ] },
    { id: "fplan", name: "VFR flight plans", also: ["follow"], acs: "PA.I.D.K4", learn: "A VFR flight plan isn't normally required, but strongly recommended.",
      more: "It doesn't get you traffic advisories. It's there so someone comes looking if you don't arrive. Once it's active, you get VFR search and rescue services. Inside the continental United States it's normally your choice. Flying to another country, you must file and activate one.", src: "AIM 5-1-5",
      oral: [
        { id: "fplan-oral1", q: "Do you need a flight plan to go VFR to Dallas? Would you file one?", a: "It's not normally required within the continental U.S. I'd file one anyway, because activating it gets me VFR search and rescue services." } ] },
    { id: "planparts", name: "What's in a flight plan", acs: "PA.I.D.K4", learn: "A VFR flight plan tells who, what, where, when, fuel and people.",
      more: "Think about what a searcher would want. Which airplane, and what type? Who's flying, and how many aboard? Where and when did it leave, by what route, altitude and airspeed? Where will it land first, and how long will that take? How much fuel? Fuel goes in as hours, not gallons.", src: "14 CFR 91.153(a)",
      oral: [
        { id: "planparts-oral1", q: "What goes in a VFR flight plan?", a: "Aircraft number and type, pilot's name and address, departure point and time, route, altitude, true airspeed, first landing, time en route, fuel in hours, and people aboard." } ] },
    { id: "planopen", name: "Opening a flight plan", also: ["planclose"], acs: "PA.I.D.K5", weak: true, learn: "Filing isn't enough. You activate it with Flight Service.",
      more: "Three steps, all yours: file it, activate it, close it. Activate it with Flight Service by radio or electronically. The control tower won't do it for you. You can also give an assumed departure time, so it opens by itself. If you then leave late, you must update it.", src: "AIM 5-1-5",
      oral: [
        { id: "planopen-oral1", q: "You filed a VFR flight plan. How does it become active?", a: "I activate it with Flight Service, by radio or electronically, or use an assumed departure time. Control towers don't automatically activate it." } ] },
    { id: "planclose", name: "Closing a flight plan", also: ["planopen"], acs: "PA.I.D.K5", weak: true, learn: "Not closed within 30 minutes after your ETA? They start searching.",
      more: "Closing it is your job. Use the nearest Flight Service Station. If you can't reach one, any ATC facility can pass it along. The tower won't close it for you, because it doesn't know you have one. Running late? Call and give a new arrival time before the half hour runs out.", src: "AIM 5-1-14",
      oral: [
        { id: "planclose-oral1", q: "You land at a tower airport. Is your VFR flight plan closed?", a: "No. Towers don't automatically close it. I close it with Flight Service. If it isn't closed within 30 minutes after my ETA, search and rescue starts." } ] },
    { id: "icept", name: "If you're intercepted", also: ["isignal"], acs: "PA.I.D.K6", learn: "Intercepted? Follow instructions, call on 121.5, squawk 7700.",
      more: "Three things, right away. Do what the intercepting aircraft shows or tells you. Call on 121.5 and say who you are, where you are and what kind of flight this is. Set your transponder to 7700, unless ATC tells you something else. Keep complying until you're positively released.", src: "AIM 5-6-13",
      oral: [
        { id: "icept-oral1", q: "A fighter pulls up beside you. What do you do?", a: "Follow its instructions right away. Call on 121.5 with my identity, position and nature of flight. Squawk 7700 unless ATC says otherwise. Comply until released." } ] },
    { id: "isignal", name: "Intercept signals", also: ["icept"], acs: "PA.I.D.K6", learn: "Rocking wings means: you've been intercepted, follow me.",
      more: "Three signals cover most of it. It rocks its wings, then turns slowly, normally left: follow me. You rock your wings back and follow. It breaks away sharply in a climbing turn: you may go. It circles an airport with its landing gear down: land here. At night, lights are added.", src: "AIM 5-6-14",
      oral: [
        { id: "isignal-oral1", q: "The intercepting aircraft rocks its wings. What does it mean, and what do you do?", a: "It means I've been intercepted, follow me. I rock my wings to show I understand, and follow." } ] },
    { id: "rarea", name: "Prohibited and restricted areas", also: ["moa", "walert"], acs: "PA.I.D.K1", learn: "Prohibited: keep out. Restricted: not while active, without permission.",
      more: "Prohibited areas are for security and national welfare. Restricted areas hide dangers you often can't see, like artillery, aerial gunnery or missiles. You need permission from the using or controlling agency for either one. A restricted area that isn't active may be open, so check with ATC or Flight Service. Permanent ones are on your chart.", src: "14 CFR 91.133(a); AIM 3-4-3",
      oral: [
        { id: "rarea-oral1", q: "What's the difference between a prohibited and a restricted area?", a: "Both need permission. Flight in prohibited areas is prohibited, usually for security. Restricted areas have hazards like artillery or missiles, and limit flight while they're active." } ] },
    { id: "moa", name: "Military Operations Areas", also: ["rarea", "walert"], acs: "PA.I.D.K1", learn: "VFR pilots may enter an active MOA, with extreme caution.",
      more: "An MOA keeps military training away from IFR traffic. You don't need permission under VFR, but fast jets may be doing aerobatics in there. Check with Flight Service within 100 miles to see if it's active. Before going in, call the controlling agency for traffic advisories. Or simply go around.", src: "AIM 3-4-5",
      oral: [
        { id: "moa-oral1", q: "Can you fly VFR through an active MOA?", a: "Yes, without permission, but with extreme caution. I'd check its status with Flight Service and contact the controlling agency for traffic advisories first." } ] },
    { id: "walert", name: "Warning and alert areas", also: ["rarea", "moa"], acs: "PA.I.D.K1", learn: "Alert areas: lots of training. Warning areas: hazards off the coast.",
      more: "Alert areas have lots of pilot training or unusual flying. You may go in, but everyone shares the job of not hitting each other. Warning areas start 3 nautical miles out from the coast and can hold real hazards. Think Gulf Coast. Neither one works like a prohibited area.", src: "AIM 3-4-4; AIM 3-4-6",
      oral: [
        { id: "walert-oral1", q: "What's an alert area? What's a warning area?", a: "An alert area may have a high volume of pilot training or unusual activity. A warning area starts 3 nautical miles offshore and may contain hazards." } ] },
    { id: "tfr", name: "Temporary Flight Restrictions", also: ["notam"], acs: "PA.I.D.R3", learn: "TFRs come by NOTAM. Check for them before every flight.",
      more: "They pop up for wildfires, disasters, big events, space launches and presidential visits. They're temporary, so your printed chart won't show them. The NOTAM tells you where, when and what's not allowed. Some have narrow exceptions, so read the actual words. Otherwise plan around it.", src: "14 CFR 91.137(a), (b); AIM 3-5-3",
      oral: [
        { id: "tfr-oral1", q: "What's a TFR, and how do you find out about one?", a: "A Temporary Flight Restriction. It keeps aircraft away from things like disasters, big events or the President. It's issued by NOTAM, so I check before every flight." } ] },
    { id: "notam", name: "NOTAMs", also: ["tfr"], acs: "PA.I.D.S2", learn: "NOTAMs tell you what's temporary: closures, outages, restrictions.",
      more: "The chart shows what's normal. A NOTAM shows what's different today: a closed runway, lights out, a radio aid off, a new crane, a TFR. Read them for your departure, your destination, the route, and the ATC center you'll fly through. Checking is part of knowing all available information before you go.", src: "AIM 5-1-3",
      oral: [
        { id: "notam-oral1", q: "What are NOTAMs, and what do you look for?", a: "Time-critical information that's temporary or not on the charts yet. I look for closed runways and taxiways, lighting, navigation aids, obstructions, and flight restrictions." } ] },
    { id: "charts", name: "Sectional charts", also: ["chsupp"], acs: "PA.I.D.S2", learn: "A sectional chart is replaced every 56 days.",
      more: "The sectional is the VFR pilot's map: ground features, airports, airspace, radio aids and obstructions. One inch is about 7 nautical miles. The terminal area chart shows more detail around Class B airspace. Both change every 56 days, so check the dates before you use one.", src: "AIM 9-1-5",
      oral: [
        { id: "charts-oral1", q: "How do you know your sectional chart is good?", a: "I check its dates. Sectionals are revised every 56 days. Then I check NOTAMs for anything newer." } ] },
    { id: "chsupp", name: "Chart Supplement", also: ["charts"], acs: "PA.I.D.S2", learn: "The Chart Supplement has the airport details a chart can't show.",
      more: "It's the book of airport facts: hours of operation, types of fuel, runway widths, lighting codes, frequencies and diagrams. Look up every airport you plan to use, plus one or two you might divert to. It's reissued every 56 days, like the sectional.", src: "AIM 9-1-5",
      oral: [
        { id: "chsupp-oral1", q: "Where would you find if an airport sells your fuel, and its hours?", a: "In the Chart Supplement. It has airport hours, fuel types, runway widths, lighting codes and more. It's issued every 56 days." } ] },
    { id: "follow", name: "Flight following", also: ["fplan"], acs: "PA.I.D.R5", weak: true, learn: "Flight following helps you see traffic. Avoiding it is still your job.",
      more: "You ask ATC for traffic advisories, and a controller calls out other airplanes on radar. It depends on their workload, so they can say no or stop. They won't turn you away from traffic unless you ask. Tell them before you change altitude. When it ends, squawk 1200.", src: "AIM 4-1-15",
      oral: [
        { id: "follow-oral1", q: "What does flight following do for you, and what doesn't it do?", a: "ATC points out traffic seen on radar, if workload allows. It doesn't replace looking outside. I still have to see and avoid other aircraft." },
        { id: "follow-oral2", q: "When can a controller turn down flight following?", a: "Any time. It depends on workload, radar limits and frequency congestion. It's completely the controller's decision." } ] },
    { id: "efb", name: "Electronic flight bag", acs: "PA.I.D.K1a", learn: "A tablet can replace paper charts if its data is current.",
      more: "For your own private flying, no special FAA approval is needed. The tablet must show the same information as the paper it replaces. You check that the data is current. It can't stand in for equipment the airplane is required to have, and it can't interfere with that equipment. Know what you'd do if it quit.", src: "AC 91-78A 9.1",
      oral: [
        { id: "efb-oral1", q: "You use a tablet for charts. What does the FAA expect?", a: "It must show the same information as the paper, be current and valid, not replace required equipment, and not interfere with the airplane's systems. I verify that." } ] },
    { id: "pave", name: "PAVE", acs: "PA.I.D.R4", learn: "PAVE: Pilot, Aircraft, enVironment, External pressures.",
      more: "Four buckets for finding risk before you go. Pilot: am I rested, healthy and current? Aircraft: is it ready, with enough fuel and performance? Environment: weather, terrain, airports, airspace, darkness. External pressures: who's waiting, and why must it be today? The last one makes good pilots ignore the other three.", src: "FAA-H-8083-2A Ch. 3",
      oral: [
        { id: "pave-oral1", q: "How do you look for risk in this trip?", a: "PAVE. Pilot, Aircraft, enVironment and External pressures. I look for hazards in each one and decide what to do about them." },
        { id: "pave-oral2", q: "Your family is waiting at the destination. How is that a risk?", a: "It's an external pressure. It can push me to ignore problems with the pilot, aircraft or weather. I'd tell them early that plans may change." } ] },
    { id: "clsA", name: "Class A", also: ["clsE", "lines"], acs: "PA.I.E.K1", learn: "Class A starts at 18,000 feet. IFR only, so not for you yet.",
      more: "Class A runs from 18,000 feet above sea level up to flight level 600. Everyone in it flies IFR with a clearance, no matter how nice the weather is. As a VFR private pilot you stay below it. It isn't drawn on your sectional chart, so you just have to know it.", src: "14 CFR 91.135(a); AIM 3-2-2",
      oral: [
        { id: "clsA-oral1", q: "What is Class A airspace, and can you fly in it?", a: "It's from 18,000 feet MSL to flight level 600. Operations there are IFR, with a clearance. As a VFR private pilot, no." } ] },
    { id: "clsB", name: "Entering Class B", also: ["clsC", "clsD"], acs: "PA.I.E.K1", weak: true, learn: "Class B: you must hear that you're cleared in.",
      more: "Class B surrounds the busiest airports, like Houston and Dallas. Generally it goes from the surface to 10,000 feet, shaped like an upside-down wedding cake. Talking to the controller isn't enough. You need a clearance: listen for the word “cleared.” Flight following doesn't count as one. No clearance? Stay below, above or outside.", src: "14 CFR 91.131(a)(1); AIM 3-2-3", pics: [["b", "Class B: solid blue line"]],
      oral: [
        { id: "clsB-oral1", q: "What do you need to enter Class B airspace?", a: "An ATC clearance before I enter. Also a two-way radio, a transponder with altitude reporting, ADS-B Out, and at least a private pilot certificate, with limited exceptions." },
        { id: "clsB-oral2", q: "You're on flight following and Class B is ahead. May you enter?", a: "Not without a clearance. Radar advisories don't change that. If I don't hear that I'm cleared into Class B, I stay out." } ] },
    { id: "clsBgear", name: "What Class B requires", also: ["clsB", "modec", "adsb"], acs: "PA.I.E.K1", learn: "Class B: private certificate, radio, transponder, ADS-B Out.",
      more: "Think pilot and airplane. The pilot: at least a private certificate, or a student with special training and endorsements for that airspace. The airplane: a two-way radio, a transponder that reports altitude, and ADS-B Out. Some of the very busiest airports, including Dallas/Fort Worth, don't allow students to fly there solo at all.", src: "14 CFR 91.131(b)(1), (c)(2), (d)",
      oral: [
        { id: "clsBgear-oral1", q: "What equipment and certificate does Class B require?", a: "A two-way radio, a transponder with altitude reporting, and ADS-B Out. The pilot needs at least a private certificate, or a student needs special training and endorsements." } ] },
    { id: "clsC", name: "Entering Class C", also: ["clsB", "clsD"], acs: "PA.I.E.K1", weak: true, learn: "Class C: talk to approach first. They must say your callsign.",
      more: "You need two-way radio communication before you enter, not a clearance. It counts once the controller answers with your callsign, even if the rest is “stand by.” If they say “aircraft calling, stand by,” that isn't you, so stay out. If they say to remain outside, you stay outside, callsign or not.", src: "14 CFR 91.130(c)(1); AIM 3-2-4", pics: [["c", "Class C: solid magenta line"]],
      oral: [
        { id: "clsC-oral1", q: "How do you enter Class C airspace?", a: "Establish two-way radio communication with approach before entering. They must use my callsign. I also need a transponder with altitude reporting and ADS-B Out." },
        { id: "clsC-oral2", q: "Approach says your callsign and “stand by.” Can you enter Class C?", a: "Yes. Communication is established because they used my callsign. If they told me to remain outside, I'd stay out." } ] },
    { id: "clsCsize", name: "The shape of Class C", also: ["clsC", "clsD"], acs: "PA.I.E.K1", learn: "Class C usually goes up to 4,000 feet above the airport.",
      more: "Generally it runs from the surface to 4,000 feet above the airport. There's an inner circle 5 miles out that touches the ground, and an outer ring to 10 miles that starts higher up. Each one is adjusted to its airport, so the chart has the final say. The chart shows sea level altitudes.", src: "AIM 3-2-4", pics: [["c", "Class C: solid magenta line"], ["calt", "From 1,500 up to 7,000 feet"]],
      oral: [
        { id: "clsCsize-oral1", q: "Describe typical Class C airspace.", a: "Surface to 4,000 feet above the airport. Usually a 5-mile core that starts at the surface and a 10-mile shelf that starts higher. I'd check the chart for the exact shape." } ] },
    { id: "clsD", name: "Entering Class D", also: ["clsC", "modec"], acs: "PA.I.E.K1", weak: true, learn: "Class D: talk to the tower before you enter.",
      more: "Class D surrounds an airport with a working control tower. It usually goes up to 2,500 feet above the airport. Same idea as Class C: get two-way radio communication first, with your callsign used. You don't need a transponder just for Class D. You also need the tower's clearance to taxi, take off or land.", src: "14 CFR 91.129(c)(1); AIM 3-2-5", pics: [["d", "Class D: dashed blue line"]],
      oral: [
        { id: "clsD-oral1", q: "What do you need to enter Class D airspace?", a: "Two-way radio communication with the tower before I enter. They must use my callsign. No transponder is required just for Class D." } ] },
    { id: "partD", name: "When the tower closes", also: ["clsE", "clsG"], acs: "PA.I.E.K1", learn: "When the tower closes, Class D becomes Class E or G.",
      more: "Many towers go home at night. Then the airspace changes, and the Chart Supplement tells you which kind: “other times Class E” or “other times Class G.” It matters for your weather minimums. Check the tower's hours before you go.", src: "AIM 3-2-5",
      oral: [
        { id: "partD-oral1", q: "The tower at your Class D airport closes at night. What airspace is it then?", a: "Class E or Class G, depending on the airport. The Chart Supplement tells me which, and the hours." } ] },
    { id: "clsE", name: "Class E", also: ["clsG"], acs: "PA.I.E.K1", learn: "Class E is controlled, but VFR pilots don't have to call anyone.",
      more: "Most of the sky you'll cruise in is Class E. It protects IFR traffic, so weather minimums are stricter than in Class G. But VFR, you need no clearance and no radio call. It can start at the surface, at 700 feet, or at 1,200 feet above the ground. The chart shows which.", src: "AIM 3-2-6", pics: [["e", "Class E from the surface: dashed magenta"], ["m7", "Class E from 700 feet: faded magenta"]],
      oral: [
        { id: "clsE-oral1", q: "What do you need to fly VFR in Class E?", a: "No clearance and no radio call. I need the VFR weather minimums. At and above 10,000 feet I'd also need a transponder and ADS-B Out." } ] },
    { id: "clsG", name: "Class G", also: ["clsE"], acs: "PA.I.E.K1", learn: "Class G is uncontrolled. It's usually the air near the ground.",
      more: "Class G is whatever hasn't been made A, B, C, D or E. Around most small airports it's a thin layer between the ground and Class E, which starts at 700 or 1,200 feet. There's no controller, but there are still rules, like VFR weather minimums. Seeing and avoiding is all yours.", src: "AIM 3-3-1",
      oral: [
        { id: "clsG-oral1", q: "What is Class G airspace?", a: "Uncontrolled airspace: anything not designated A, B, C, D or E. It's usually from the surface up to where Class E starts, often 700 or 1,200 feet." } ] },
    { id: "overlap", name: "Overlapping airspace", also: ["clsC", "clsD"], acs: "PA.I.E.R1", learn: "When two airspaces overlap, follow the stricter rules.",
      more: "The order of strictness is the alphabet: A, B, C, D, E, then G. So if Class D sits inside the edge of Class C, use the Class C rules in the shared part. When you're unsure which one you're in, the stricter one is the safe answer.", src: "AIM 3-1-3",
      oral: [
        { id: "overlap-oral1", q: "Two classes of airspace overlap. Which rules apply?", a: "The more restrictive one. A is strictest, then B, C, D, E and G." } ] },
    { id: "wxb", name: "Class B weather", also: ["wx152"], acs: "PA.I.E.S1", learn: "Class B VFR weather: 3 miles and clear of clouds.",
      more: "Every other controlled airspace makes you stay a set distance from clouds. In Class B you only have to stay out of them, because the controller separates everyone. Visibility is still 3 statute miles.", src: "14 CFR 91.155(a)",
      oral: [
        { id: "wxb-oral1", q: "What are the VFR weather minimums in Class B?", a: "3 statute miles visibility and clear of clouds." } ] },
    { id: "wx152", name: "Cloud distance: 3-152", also: ["wxb", "wxhi", "wxg"], acs: "PA.I.E.S1", weak: true, learn: "C, D and low E: 3 miles, 1,000 above, 500 below, 2,000 beside.",
      more: "Remember 3-152: 3 miles visibility, 1,000 feet above clouds, 500 below, 2,000 beside. Picture a Cessna 152. It covers Class C, Class D, and Class E below 10,000 feet. The idea is simple: if an airplane pops out of a cloud, you both have time to see each other.", src: "14 CFR 91.155(a)",
      oral: [
        { id: "wx152-oral1", q: "What are the VFR weather minimums in Class E below 10,000 feet?", a: "3 statute miles visibility. 500 feet below, 1,000 feet above and 2,000 feet horizontally from clouds. Class C and D are the same." },
        { id: "wx152-oral2", q: "Why are there cloud distance rules?", a: "So VFR pilots have time to see and avoid airplanes coming out of the clouds." } ] },
    { id: "wxhi", name: "Weather up high", also: ["wx152", "wxg"], acs: "PA.I.E.S1", learn: "Class E at 10,000 feet or higher: 5 miles and 1-1-1.",
      more: "Airplanes may go faster than 250 knots up there, so everything is bigger. 5 statute miles visibility. 1,000 feet above clouds, 1,000 below, and 1 statute mile to the side. It's measured above sea level.", src: "14 CFR 91.155(a)",
      oral: [
        { id: "wxhi-oral1", q: "VFR at 11,500 feet in Class E. What weather do you need?", a: "5 statute miles visibility. 1,000 feet above, 1,000 below and 1 statute mile horizontally from clouds." } ] },
    { id: "wxg", name: "Class G weather", also: ["wx152", "wxhi"], acs: "PA.I.E.S1", weak: true, learn: "Low Class G: by day 1 mile, clear of clouds. At night 3-152.",
      more: "This is for 1,200 feet or less above the ground. By day you need just 1 mile and to stay clear of clouds. At night it's 3 miles, 1,000 above, 500 below, 2,000 beside. Higher Class G is stricter by day too. Legal isn't the same as smart: 1 mile is very little to see with.", src: "14 CFR 91.155(a)",
      oral: [
        { id: "wxg-oral1", q: "You're at 800 feet above the ground in Class G. What weather do you need, day and night?", a: "Day: 1 statute mile and clear of clouds. Night: 3 statute miles, 500 below, 1,000 above and 2,000 horizontal." } ] },
    { id: "svfr", name: "Special VFR", also: ["svfrn", "wx152"], acs: "PA.I.E.K4", weak: true, learn: "Special VFR: a clearance, 1 mile, and clear of clouds.",
      more: "It's a way in or out when the airport's weather is below normal VFR. It only works in airspace that touches the ground around an airport. You have to ask for it. It's handy when a thin layer blocks an otherwise good day, and a trap when the weather is getting worse.", src: "14 CFR 91.157(b), (c); AIM 4-4-6",
      oral: [
        { id: "svfr-oral1", q: "What is special VFR?", a: "A clearance to operate in a surface area when the weather is below basic VFR. I need 1 statute mile visibility and must stay clear of clouds." } ] },
    { id: "svfrn", name: "Special VFR at night", also: ["svfr"], acs: "PA.I.E.K4", learn: "Special VFR at night takes an instrument rating and IFR airplane.",
      more: "By day, a private pilot can ask for special VFR. Between sunset and sunrise, the pilot must be qualified for instrument flight and the airplane must be equipped for it. Without an instrument rating, night special VFR isn't available to you. Some very busy airports don't allow it at all: the chart says NO SVFR.", src: "14 CFR 91.157(b)(4)",
      oral: [
        { id: "svfrn-oral1", q: "Can you get a special VFR clearance at night?", a: "Not without an instrument rating. From sunset to sunrise the pilot must meet instrument requirements and the airplane must be equipped for IFR." } ] },
    { id: "modec", name: "Where you need a transponder", also: ["adsb", "clsC"], acs: "PA.I.E.S2", weak: true, learn: "Transponder: A, B, C, 30 miles from Class B, and above 10,000.",
      more: "The rule means a transponder that reports altitude. You need it in Class A, B and C. Above Class B or C up to 10,000 feet. Within 30 miles of the main Class B airports, even down low. And at 10,000 feet or higher, except close to the ground. If it breaks, call ATC and ask. They can approve it.", src: "14 CFR 91.215(b)(1), (b)(2), (b)(4), (b)(5)(i)", pics: [["veil", "The 30-mile ring: thin solid magenta"]],
      oral: [
        { id: "modec-oral1", q: "Where do you need a transponder with altitude reporting?", a: "Class A, B and C. Above B and C up to 10,000 feet. Within 30 miles of the main Class B airports. And at or above 10,000 feet, except within 2,500 feet of the ground." } ] },
    { id: "adsb", name: "ADS-B Out", also: ["modec"], acs: "PA.I.E.S2", learn: "ADS-B Out is needed about everywhere a transponder is.",
      more: "ADS-B Out sends your position to controllers and other airplanes. You need it in Class A, B and C, above B and C up to 10,000 feet, inside the 30-mile ring around the main Class B airports, and in Class E at 10,000 feet or higher. Texas extra: over the Gulf, from 3,000 feet up, out to 12 miles. If you have it, keep it on.", src: "14 CFR 91.225(d), (f)",
      oral: [
        { id: "adsb-oral1", q: "Where is ADS-B Out required?", a: "Class A, B and C, above B and C to 10,000 feet, within 30 miles of the main Class B airports, Class E at or above 10,000 feet, and over the Gulf from 3,000 feet." } ] },
    { id: "speed200", name: "Speed limits", also: ["clsB"], acs: "PA.I.E.K1", learn: "Below 10,000 feet: 250 knots. Near a Class C or D airport: 200.",
      more: "These are indicated airspeeds. Below 10,000 feet above sea level: 250 knots. Within 4 miles of the main Class C or D airport, at 2,500 feet or lower: 200 knots. Under Class B, or in a VFR corridor through it: 200 too. You won't reach these in a small airplane, but examiners ask.", src: "14 CFR 91.117(a), (b), (c)",
      oral: [
        { id: "speed200-oral1", q: "What are the speed limits in airspace?", a: "250 knots below 10,000 feet. 200 knots at or below 2,500 feet within 4 miles of a Class C or D primary airport, and 200 under Class B or in its VFR corridors." } ] },
    { id: "lines", name: "Airspace lines on the chart", also: ["clsB", "clsC", "clsD", "clsE"], acs: "PA.I.E.K2", weak: true, learn: "Solid blue B. Solid magenta C. Dashed blue D. Dashed magenta E.",
      more: "Solid lines are the two big ones: blue for B, magenta for C. Dashed lines are the two small ones: blue for D, magenta for Class E that starts at the ground. A memory trick: the solid ones are stricter, because they need more from you. Colors go blue, magenta, blue, magenta: B, C, D, E.", src: "FAA Chart Users' Guide pp. 16, 17, 26, 27", pics: [["b", "Class B: solid blue"], ["c", "Class C: solid magenta"], ["d", "Class D: dashed blue"], ["e", "Class E at the surface: dashed magenta"]],
      oral: [
        { id: "lines-oral1", q: "What line shows each class of airspace on a sectional?", a: "Class B is solid blue. Class C is solid magenta. Class D is dashed blue. Class E starting at the surface is dashed magenta." } ] },
    { id: "fade", name: "The faded magenta band", also: ["clsE", "clsG"], acs: "PA.I.E.K2", learn: "Faded magenta: Class E starts 700 feet above the ground.",
      more: "Inside the faded magenta band, Class E starts at 700 feet above the ground, with Class G below. You'll see it around most airports that have instrument approaches. Outside it, Class E usually starts at 1,200 feet. A faded blue band marks a 1,200-foot or higher floor next to Class G.", src: "FAA Chart Users' Guide p. 17", pics: [["m7", "Faded magenta: Class E from 700 feet"], ["b12", "Faded blue: from 1,200 feet or higher"]],
      oral: [
        { id: "fade-oral1", q: "What does the faded magenta area on a sectional mean?", a: "Class E airspace starts at 700 feet above the ground there. Below that is Class G." } ] },
    { id: "chalt", name: "Airspace altitudes on the chart", also: ["lines", "clsB"], acs: "PA.I.E.K2", learn: "Two stacked numbers: top and bottom, in hundreds of feet.",
      more: "Add two zeros. 90 over 20 means the top is 9,000 feet and the bottom is 2,000 feet, both above sea level. SFC means it starts at the surface. One number in a dashed blue box is the top of Class D. A minus sign in that box means up to, but not including.", src: "FAA Chart Users' Guide p. 16", pics: [["balt", "Class B: 2,000 to 9,000 feet"], ["calt", "Class C: 1,500 to 7,000 feet"], ["dalt", "Class D: surface to 3,000 feet"]],
      oral: [
        { id: "chalt-oral1", q: "You see 90 over 20 in blue. What does it tell you?", a: "That part of the Class B goes from 2,000 feet to 9,000 feet, above sea level." } ] },
    { id: "mef", name: "The big blue numbers", also: ["towers", "minalt"], acs: "PA.I.E.K2", learn: "The big blue number: the highest thing in that box of the chart.",
      more: "It's called the maximum elevation figure. The big digit is thousands and the small one is hundreds, above sea level. It covers ground, trees and towers in that box, and it's rounded up. Fly above it, with some extra, and you'll clear what the FAA knows about. New towers may not be on it yet.", src: "FAA Chart Users' Guide p. 12", pics: [["mef", "12,500 feet"]],
      oral: [
        { id: "mef-oral1", q: "What's the big blue number in each box of the sectional?", a: "The maximum elevation figure. It's the highest terrain or obstacle in that box, in thousands and hundreds of feet above sea level, rounded up." } ] },
    { id: "towers", name: "Towers on the chart", also: ["mef"], acs: "PA.I.E.K2", learn: "Tower numbers: top one above sea level, one in parentheses above ground.",
      more: "The top number is what your altimeter would read at the top of the tower. The number in parentheses is how tall it stands. A small symbol means shorter than 1,000 feet. The tall, spired one means 1,000 feet or more. UC means under construction or not verified yet. Watch for wires stretching outward.", src: "FAA Chart Users' Guide p. 11", pics: [["tower", "Under 1,000 feet tall"], ["tower2", "1,000 feet tall or more"]],
      oral: [
        { id: "towers-oral1", q: "A tower symbol has 1473 with 394 in parentheses. What does that mean?", a: "The top is 1,473 feet above sea level, and the tower is 394 feet tall." } ] },
    { id: "aptsym", name: "Airport symbols", also: ["chsupp"], acs: "PA.I.E.K2", learn: "Blue airport: control tower. Magenta airport: no tower.",
      more: "Color comes first: blue has a control tower, magenta doesn't. Little ticks around the circle mean fuel is available. A star on top means a beacon at night. An open circle with no runway lines means a soft surface, like grass. Look in the Chart Supplement for the details, like fuel types and hours.", src: "FAA Chart Users' Guide pp. 14, 15", pics: [["aptb", "Blue: has a tower"], ["aptm", "Magenta: no tower. Ticks: fuel"], ["aptg", "Open circle: not a hard surface"]],
      oral: [
        { id: "aptsym-oral1", q: "What do blue and magenta airports mean, and the ticks around them?", a: "Blue has a control tower. Magenta doesn't. Ticks around the symbol mean fuel is available." } ] },
    { id: "turns", name: "Which way to turn", acs: "PA.I.E.S2", learn: "No tower? Make left turns, unless marked for right.",
      more: "At an airport with no tower in Class G or E, all turns when approaching to land are to the left, unless light signals or markings show right. On the chart, RP and a runway number means right pattern for that runway. RP 18 means right traffic for runway 18. The asterisk means see the Chart Supplement.", src: "14 CFR 91.126(b)(1); FAA Chart Users' Guide p. 16",
      oral: [
        { id: "turns-oral1", q: "Which way do you turn in the pattern at an airport without a tower?", a: "Left, unless light signals or markings show right. RP on the chart means right pattern for the runway listed." } ] },
    { id: "sfra", name: "Special flight rules areas", acs: "PA.I.E.K3", learn: "Some places have their own rules. Washington, DC is the big one.",
      more: "A Special Flight Rules Area has extra rules in Part 93, and it's marked on the chart. Around Washington, DC, pilots need special awareness training and must follow security rules published by NOTAM. You probably won't go there soon, but examiners want you to know such places exist and how to find their rules.", src: "AIM 3-5-7; AIM 3-5-8",
      oral: [
        { id: "sfra-oral1", q: "What is a Special Flight Rules Area?", a: "Airspace with its own rules in 14 CFR part 93. Washington, DC has one that needs special training. They're marked on the charts." } ] },
    { id: "densalt", name: "Density altitude", also: ["hhh", "thin", "palt"], acs: "PA.I.F.K2a", weak: true, learn: "Density altitude is the altitude your airplane feels like it's at.",
      more: "It's pressure altitude corrected for temperature. On a hot day the air is thin, so the airplane performs as if it were much higher than the airport really is. An airport near sea level can act like one thousands of feet up. That's why a Texas summer afternoon needs more runway than a winter morning.", src: "PHAK Ch. 11",
      oral: [
        { id: "densalt-oral1", q: "What is density altitude?", a: "Pressure altitude corrected for nonstandard temperature. The airplane performs as if it were at that altitude." },
        { id: "densalt-oral2", q: "Why should a pilot care about density altitude?", a: "High density altitude means thin air: less power, less thrust and less lift. Takeoffs get longer and climbs get weaker." } ] },
    { id: "palt", name: "Pressure altitude", also: ["densalt", "isa"], acs: "PA.I.F.K1", learn: "Set the altimeter to 29.92 and read your pressure altitude.",
      more: "Performance charts usually ask for pressure altitude, not field elevation. Set 29.92 and read it, or correct the field elevation for today's altimeter setting. Low pressure raises it, high pressure lowers it. Then put your altimeter setting back before you fly.", src: "PHAK Ch. 11",
      oral: [
        { id: "palt-oral1", q: "How do you find pressure altitude?", a: "Set the altimeter to 29.92 and read it. Or correct field elevation for the current altimeter setting, or use a flight computer." } ] },
    { id: "hhh", name: "High, hot and humid", also: ["densalt"], acs: "PA.I.F.K2a", weak: true, learn: "High, hot, humid: all three make the air thinner.",
      more: "Four things raise density altitude: high elevation, low pressure, high temperature and high humidity. Humid air is thinner because water vapor is lighter than air. There's no simple chart for humidity, so expect a little less performance on a muggy day and leave yourself extra room.", src: "PHAK Ch. 11",
      oral: [
        { id: "hhh-oral1", q: "What conditions cause high density altitude?", a: "High elevation, low pressure, high temperature, high humidity, or some mix of those." } ] },
    { id: "thin", name: "What thin air does", also: ["densalt"], acs: "PA.I.F.K2a", learn: "Thin air cuts power, thrust and lift, all at once.",
      more: "The engine takes in less air, so it makes less power. The propeller bites less air, so there's less thrust. The wings get less force, so you must move faster through the air to fly. But you still lift off at the same number on the airspeed indicator. You're just rolling faster over the ground when you get there.", src: "PHAK Ch. 11",
      oral: [
        { id: "thin-oral1", q: "How does high density altitude affect your takeoff?", a: "Less engine power, less propeller thrust and less lift. The takeoff roll is longer and the climb is weaker." },
        { id: "thin-oral2", q: "At a high, hot airport, do you rotate at a different indicated airspeed?", a: "No, the same indicated airspeed. True airspeed and groundspeed are higher, so it uses more runway." } ] },
    { id: "isa", name: "A standard day", also: ["palt", "densalt"], acs: "PA.I.F.K1", learn: "Standard at sea level: 15 degrees C and 29.92.",
      more: "The charts compare everything to a standard day: 15 degrees Celsius, or 59 Fahrenheit, and 29.92 inches at sea level. It cools about 2 degrees Celsius every 1,000 feet. So standard at 2,000 feet is about 11. If it's warmer than that, your density altitude is higher than your pressure altitude.", src: "PHAK Ch. 11",
      oral: [
        { id: "isa-oral1", q: "What is a standard day at sea level?", a: "15 degrees Celsius, or 59 Fahrenheit, and 29.92 inches of mercury. Temperature drops about 2 degrees Celsius per 1,000 feet." } ] },
    { id: "preper", name: "Numbers you must know first", also: ["charts2"], acs: "PA.I.F.R1", weak: true, learn: "Before any flight: runway lengths, and your takeoff and landing distances.",
      more: "This one applies to every flight, even once around the pattern. Know the runway lengths where you'll use them, and your takeoff and landing distances from the flight manual. Work them out for today's weight, wind and temperature, the airport's elevation and the runway's slope. Then compare: is there plenty of runway?", src: "14 CFR 91.103(b)",
      oral: [
        { id: "preper-oral1", q: "What performance information must you have before any flight?", a: "Runway lengths at the airports I'll use, and takeoff and landing distance data for my airplane." } ] },
    { id: "charts2", name: "What the charts assume", also: ["preper"], acs: "PA.I.F.R3", weak: true, learn: "Charts assume a new airplane and a good runway. Add extra room.",
      more: "The numbers came from a new airplane in good shape, flown in normal conditions by a pilot with average skill. Takeoff charts also usually assume a paved, level, dry runway. Yours is older and the grass may be wet. So read the notes, round toward the worse number, and add a margin of your own.", src: "PHAK Ch. 11",
      oral: [
        { id: "charts2-oral1", q: "Your chart says 1,500 feet. Will you really use 1,500 feet?", a: "Probably more. The data comes from a new airplane with average piloting skill on a good runway. I add a safety margin." },
        { id: "charts2-oral2", q: "Your numbers fall between two lines on the chart. What do you do?", a: "Interpolate between them, or use the more conservative line." } ] },
    { id: "windto", name: "Wind and distance", also: ["xwind", "fastland"], acs: "PA.I.F.K2d", weak: true, learn: "Headwind shortens takeoff and landing. A tailwind stretches them a lot.",
      more: "A headwind equal to one tenth of your takeoff speed cuts the distance about 19 percent. The same wind from behind adds about 21 percent. Say you lift off at 60 knots: just 6 knots of tailwind costs you a fifth more runway. Landing works the same way. So check the wind and use the runway that faces it.", src: "PHAK Ch. 11",
      oral: [
        { id: "windto-oral1", q: "How does wind change your takeoff distance?", a: "A headwind shortens it and a tailwind lengthens it. A tailwind of 10 percent of takeoff speed adds about 21 percent." } ] },
    { id: "fastland", name: "Landing too fast", also: ["windto", "hydro"], acs: "PA.I.F.K2b", weak: true, learn: "Land 10 percent too fast and you need 20 percent more runway.",
      more: "The energy you have to get rid of grows with the square of your speed. Ten percent extra speed means at least 20 percent more distance. So 66 knots instead of 60 matters. Use the speed in your handbook. Too slow is dangerous too: you could stall or sink hard.", src: "PHAK Ch. 11",
      oral: [
        { id: "fastland-oral1", q: "What happens if you cross the threshold 10 percent too fast?", a: "Landing distance grows about 20 percent or more. If I can't fix it early, I go around." } ] },
    { id: "heavy", name: "What weight does", also: ["fullseats", "preper"], acs: "PA.I.F.K2f", weak: true, learn: "Ten percent more weight: about 20 percent more takeoff distance.",
      more: "A heavy airplane lifts off faster, rolls farther, climbs slower and stalls at a higher speed. Ten percent more weight adds at least 21 percent to the takeoff and about 10 percent to the landing. The airplane can be under its maximum weight and still be too heavy for a short runway on a hot day.", src: "PHAK Ch. 11; PHAK Ch. 10",
      oral: [
        { id: "heavy-oral1", q: "How does extra weight affect performance?", a: "Higher takeoff and stall speeds, longer takeoff and landing, slower climb, lower cruise speed and shorter range." },
        { id: "heavy-oral2", q: "You're under maximum gross weight. Does that mean you can take off safely?", a: "Not by itself. Runway length, density altitude, wind, slope and obstacles might mean I need to be lighter." } ] },
    { id: "slope", name: "Slope and surface", also: ["windto", "hydro"], acs: "PA.I.F.K2d", learn: "Uphill, grass, mud or snow: all make takeoff longer.",
      more: "Anything that isn't hard and smooth holds the tires back. Uphill slows you too. Downhill helps the takeoff but makes landing longer. Your takeoff chart probably assumes paved, level and dry, so look for a note about grass. The Chart Supplement tells you the runway's surface and slope.", src: "PHAK Ch. 11",
      oral: [
        { id: "slope-oral1", q: "How do runway surface and slope affect takeoff?", a: "Soft or rough surfaces and uphill slopes make the ground roll longer. Downhill shortens takeoff but lengthens landing." } ] },
    { id: "hydro", name: "Hydroplaning", also: ["fastland", "slope"], acs: "PA.I.F.K2d", learn: "Hydroplaning: tires ride on water, so brakes and steering quit.",
      more: "A thin layer of water lifts the tires off the runway. To find the lowest speed where it starts, take 9 times the square root of your tire pressure. At 36 psi, that's 9 times 6, or 54 knots. Land at the right speed, into the wind, and go easy on the controls and brakes.", src: "PHAK Ch. 11",
      oral: [
        { id: "hydro-oral1", q: "What is hydroplaning and how do you avoid it?", a: "The tires ride on a film of water, so braking and steering are nearly gone. I land at the proper speed, into the wind, on a long enough runway." } ] },
    { id: "xwind", name: "Crosswind component", also: ["windto"], acs: "PA.I.F.K1", learn: "The sideways part of the wind is your crosswind component.",
      more: "Only part of an angled wind pushes you sideways. Your handbook has a chart. Take the angle between the runway and the wind, and read off the headwind and crosswind. A 25-knot wind at 30 degrees off is about 13 knots of crosswind. The handbook lists the most crosswind it was shown to handle. Your own limit may be lower.", src: "PHAK Ch. 11",
      oral: [
        { id: "xwind-oral1", q: "How do you find the crosswind component?", a: "Take the angle between the wind and the runway, and use the crosswind chart. Then compare it to the demonstrated crosswind in the handbook and my own limit." } ] },
    { id: "wbmath", name: "Weight times arm", also: ["wbterms", "shift"], acs: "PA.I.F.S1", weak: true, learn: "Weight times arm is moment. Total moment divided by weight is CG.",
      more: "The arm is how far something sits from a fixed starting line called the datum. Multiply each item's weight by its arm to get its moment. Add up all the weights and all the moments. Divide total moment by total weight. That's your center of gravity, the balance point. Then check that it's inside the limits.", src: "PHAK Ch. 10", pics: [["cg", "The balance point must fall between the limits"]],
      oral: [
        { id: "wbmath-oral1", q: "Walk me through a weight and balance.", a: "Weight times arm gives each moment. Add the weights and the moments. Total moment divided by total weight is the CG. Then I check weight and CG against the limits." } ] },
    { id: "wbterms", name: "Useful load", also: ["wbmath", "fullseats"], acs: "PA.I.F.S1", learn: "Useful load is what you can add: people, bags and fuel.",
      more: "Start with the basic empty weight, from that airplane's own records. Subtract it from the maximum weight. What's left is useful load: you, your passengers, bags, usable fuel and drainable oil. Gasoline weighs 6 pounds a gallon. Every airplane is a little different, so never borrow another one's numbers.", src: "PHAK Ch. 10",
      oral: [
        { id: "wbterms-oral1", q: "What is useful load?", a: "Maximum weight minus basic empty weight. It covers the pilot, passengers, baggage, usable fuel and drainable oil." },
        { id: "wbterms-oral2", q: "Where do you get the airplane's empty weight?", a: "From the weight and balance records for that exact airplane, not the sample in the handbook." } ] },
    { id: "fullseats", name: "Full seats or full fuel", also: ["wbterms", "heavy"], acs: "PA.I.F.R2", weak: true, learn: "Many airplanes can't carry full seats, full bags and full tanks.",
      more: "Just because there's a seat doesn't mean you can fill it. In many airplanes, filling the seats, bags and tanks puts you over the limit. Then you choose: less fuel, fewer bags or fewer people. If you take less fuel, plan a stop. Use real weights, not guesses.", src: "PHAK Ch. 10",
      oral: [
        { id: "fullseats-oral1", q: "Can you fill every seat and the tanks?", a: "Often not. I run the numbers. If we're over, I take less fuel, fewer bags or fewer people." } ] },
    { id: "cgaft", name: "Tail heavy", also: ["cgfwd", "shift"], acs: "PA.I.F.K2e", weak: true, learn: "CG too far back: unstable, and hard to recover from a stall.",
      more: "This is the dangerous direction. With the balance point too far back, the airplane doesn't want to straighten itself out. The controls feel light, so it's easy to overstress it. Worst of all, you might not get the nose down to recover from a stall or spin. Heavy bags in the very back cause it.", src: "PHAK Ch. 10; PHAK Ch. 5", pics: [["cg", "Too close to the tail: hard to control"]],
      oral: [
        { id: "cgaft-oral1", q: "What happens if your CG is behind the aft limit?", a: "The airplane is less stable, with light controls, and it may be impossible to recover from a stall or spin." } ] },
    { id: "cgfwd", name: "Nose heavy", also: ["cgaft", "shift"], acs: "PA.I.F.K2e", learn: "CG too far forward: hard to raise the nose, especially landing.",
      more: "With the balance point too far forward, you need a lot more back pressure. Raising the nose for takeoff is harder. On landing, you might not be able to flare, and you could slam the nosewheel. It also stalls at a higher speed and cruises slower, because the tail has to push down harder.", src: "PHAK Ch. 10; PHAK Ch. 5", pics: [["cg", "Too close to the nose: hard to flare"]],
      oral: [
        { id: "cgfwd-oral1", q: "What happens if your CG is ahead of the forward limit?", a: "The nose is hard to raise. It may be impossible to flare. Stall speed is higher and cruise is slower." } ] },
    { id: "shift", name: "Moving weight", also: ["wbmath", "cgaft", "cgfwd"], acs: "PA.I.F.S1", learn: "Move bags forward and the CG moves forward. Total weight stays the same.",
      more: "If your weight is fine but the balance is off, don't take anything out. Move it. Shifting a bag from the back to the front moves the CG forward. How far depends on how heavy the bag is and how far it moves. Then run the numbers again before you go.", src: "PHAK Ch. 10",
      oral: [
        { id: "shift-oral1", q: "Your weight is fine but the CG is too far back. What do you do?", a: "Move weight forward, like bags or a heavier passenger, and figure the CG again." } ] },
    { id: "limits", name: "Airplane limitations", also: ["asi"], acs: "PA.I.F.R2", weak: true, learn: "Limits in the flight manual, on markings and placards are the law.",
      more: "A rule says you can't operate the airplane without following its operating limitations. They're in Section 2 of most handbooks, on the colored instrument markings, and on placards in the cockpit. Maximum weight and CG limits are there too. So going over weight isn't just risky. It's against the regulations.", src: "14 CFR 91.9(a); PHAK Ch. 9",
      oral: [
        { id: "limits-oral1", q: "Is it legal to fly a little over maximum gross weight?", a: "No. 91.9 requires me to follow the operating limitations, and maximum weight is one of them." },
        { id: "limits-oral2", q: "Where do you find your airplane's limitations?", a: "The flight manual, usually Section 2, plus instrument markings and placards." } ] },
    { id: "asi", name: "Airspeed colors", also: ["va", "limits"], acs: "PA.I.F.R2", weak: true, learn: "White: flaps. Green: normal. Yellow: smooth air only. Red: never.",
      more: "Read the colors from slow to fast. White is where flaps may be down. Its slow end is the stall speed in landing configuration. Green is normal. Its slow end is the stall speed with flaps up. Yellow is for smooth air only, and carefully. The red line is never exceed. These numbers come from your airplane's own dial and handbook.", src: "PHAK Ch. 9", pics: [["asi", "White, green, yellow, then the red line"]],
      oral: [
        { id: "asi-oral1", q: "Explain the colors on the airspeed indicator.", a: "White is the flap range, from Vs0 to Vfe. Green is normal, from Vs1 to Vno. Yellow is caution, smooth air only. Red is Vne, never exceed." } ] },
    { id: "vxvy", name: "Vx and Vy", also: ["backside"], acs: "PA.I.F.K1", weak: true, learn: "Vx: most height over the shortest distance. Vy: most height per minute.",
      more: "Vx is best angle of climb. Use it to clear trees at the end of a short runway. Vy is best rate. It gets you up fastest by the clock, so use it for a normal climb. A memory trick: the letter X has more angles than Y. You'll need your own airplane's numbers by heart.", src: "PHAK Ch. 11",
      oral: [
        { id: "vxvy-oral1", q: "What's the difference between Vx and Vy?", a: "Vx is best angle: the most altitude for the distance. Vy is best rate: the most altitude for the time. I use Vx to clear obstacles." } ] },
    { id: "va", name: "Maneuvering speed", also: ["gload", "asi"], acs: "PA.I.F.R2", weak: true, learn: "Bumpy air? Slow to Va. It's lower when you're light.",
      more: "Below maneuvering speed, the wing stalls before one full control movement or a gust can overload it. It goes down when the airplane is light, because a light airplane gets tossed harder. It isn't marked on the airspeed indicator, so look in the handbook. It doesn't protect you from repeated or combined full control movements.", src: "PHAK Ch. 8; PHAK Ch. 11",
      oral: [
        { id: "va-oral1", q: "What is Va, and how does weight change it?", a: "Design maneuvering speed. At or below it, one full control input or a gust shouldn't break the airplane. It's lower when I'm lighter." },
        { id: "va-oral2", q: "Does flying below Va make any control movement safe?", a: "No. It doesn't protect against repeated full inputs, or full inputs in more than one axis at once." } ] },
    { id: "gload", name: "Load factor in turns", also: ["stallaoa", "va"], acs: "PA.I.F.K3", weak: true, learn: "A level 60-degree bank doubles your weight: 2 Gs.",
      more: "In a level turn the wings hold up more than your weight. At 60 degrees of bank it's double. Past 45 degrees or so it climbs quickly. Your stall speed rises too, by the square root of the load. An airplane that stalls at 50 knots wings level would stall near 71 in a level 60-degree bank.", src: "PHAK Ch. 5",
      oral: [
        { id: "gload-oral1", q: "What does a steep turn do to load factor and stall speed?", a: "Both go up. A level 60-degree bank is 2 Gs, and stall speed rises by the square root of that, about 40 percent." } ] },
    { id: "stallaoa", name: "Why airplanes stall", also: ["gload"], acs: "PA.I.F.K3", weak: true, learn: "A wing stalls from too much angle, not too little speed.",
      more: "A wing stalls when it meets the air at too steep an angle, called the critical angle of attack. The smooth flow breaks away and the lift drops. It can happen at any airspeed, like in a steep turn or a hard pull-up. So the fix is always to lower that angle: ease the nose down first.", src: "PHAK Ch. 5",
      oral: [
        { id: "stallaoa-oral1", q: "What causes a stall?", a: "Exceeding the critical angle of attack. It can happen at any airspeed." } ] },
    { id: "ground", name: "Ground effect", also: ["backside"], acs: "PA.I.F.K3", weak: true, learn: "Near the ground there's less drag, so you can float or lift off early.",
      more: "Within several feet of the runway, the ground gets in the way of the air spilling off your wings. Drag drops. On landing you float, especially if you're fast. On takeoff you can lift off too slow. Then, as you climb out of it, drag comes back and you may sink. Stay low and build speed first.", src: "PHAK Ch. 5",
      oral: [
        { id: "ground-oral1", q: "What is ground effect?", a: "Within several feet of the surface, the ground changes the airflow around the wing and cuts induced drag. I may float on landing or lift off before I can really climb." } ] },
    { id: "lefty", name: "Why it pulls left", also: ["stallaoa"], acs: "PA.I.F.K3", learn: "Propellers pull the nose left. Use right rudder.",
      more: "Four things do it: torque, the corkscrew of air hitting the tail, the spinning propeller acting like a gyroscope, and P-factor. P-factor means the downward-moving blade pulls harder when the nose is high. It's strongest with high power and low speed, like takeoff and climb. That's why your instructor keeps saying “right rudder.”", src: "PHAK Ch. 5",
      oral: [
        { id: "lefty-oral1", q: "Why does the airplane turn left on takeoff?", a: "Torque, corkscrewing slipstream, gyroscopic action and P-factor. They're strongest at high power and low airspeed, so I add right rudder." } ] },
    { id: "backside", name: "Slow needs more power", also: ["ground", "stallaoa"], acs: "PA.I.F.K3", learn: "Very slow flight takes more power, not less.",
      more: "Normally you need more power to go faster. Get slow enough and it flips: the slower you go, the more power it takes to hold altitude. It's called the region of reversed command. On a slow, nose-high approach, pulling back won't stop a sink. You need power, and if you're too low and slow, there may not be enough.", src: "PHAK Ch. 11",
      oral: [
        { id: "backside-oral1", q: "What is the region of reversed command?", a: "Flight so slow that holding altitude takes more power as you slow down. I need power, not just back pressure, to stop a sink." } ] }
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
    { id: "oiltemp", fact: "tomato", label: "Oil temp gauge (air-cooled engine)", src: "14 CFR 91.205(b)(7)",
      good: "Works", off: "Dead", on: ["day", "night", "ifr", "lesson"],
      why: "Air-cooled engines need a working oil temperature gauge.", fix: { say: "Replace the gauge", cost: 140 } },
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
      why: "", legal: "SAIBs are advice. Only ADs are mandatory.", fix: { say: "Do what it suggests", cost: 170 } }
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
     "quiz: true" is a plain right-or-wrong question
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
        { say: "They're legal. Go", how: "bad", risky: true, cash: -280, then: "Legal, but two new risks at once is how trouble starts." } ] },

    /* ---------- weather ---------- */
    { id: "wx-ceil1", fact: "ceiling", src: "Aviation Weather Handbook 24.4.3.9", quiz: true,
      q: "FEW008 SCT012 BKN025 OVC040. What's the ceiling?",
      picks: [
        { say: "2,500 feet", how: "best", cash: 120, then: "The ceiling is the lowest broken or overcast layer." },
        { say: "800 feet", how: "bad", cash: -100, then: "A few clouds aren't a ceiling. Look for broken or overcast." },
        { say: "1,200 feet", how: "bad", cash: -100, then: "Scattered isn't a ceiling. Look for broken or overcast." } ] },
    { id: "wx-ceil2", fact: "ceiling", src: "Aviation Weather Handbook 24.4.3.9", quiz: true,
      q: "Thick fog. The METAR says VV003. Is there a ceiling?",
      picks: [
        { say: "Yes, 300 feet", how: "best", cash: 120, then: "VV is vertical visibility. In a hidden sky, that's the ceiling." },
        { say: "No, that's just visibility", how: "bad", cash: -100, then: "VV counts. When the sky is hidden, it's the ceiling." } ] },
    { id: "wx-height1", fact: "height", src: "Aviation Weather Handbook 24.4.3.9", quiz: true,
      q: "Your field sits at 300 feet. Clouds are BKN012. What will your altimeter read there?",
      picks: [
        { say: "1,500 feet", how: "best", cash: 120, then: "1,200 above the ground, plus 300 feet of field elevation." },
        { say: "1,200 feet", how: "bad", cash: -100, then: "METAR heights are above the ground. Add the field elevation." } ] },
    { id: "wx-vis1", fact: "vismin", src: "14 CFR 91.155(c), (d)",
      q: "Our Class D field reports 2 1/2 miles in mist. A renter wants VFR.",
      picks: [
        { say: "Wait for 3 miles", how: "best", cash: 120, then: "VFR takeoffs in Class D need 3 miles of visibility." },
        { say: "Fine, they know the area", how: "bad", cash: -250, then: "Knowing the area doesn't help. Class D needs 3 miles." } ] },
    { id: "wx-vis2", fact: "vismin", src: "14 CFR 91.155(c), (d)",
      q: "Class D. Ceiling 900 feet, visibility 10 miles. Go VFR beneath it?",
      picks: [
        { say: "No, wait for 1,000 feet", how: "best", cash: 120, then: "Great visibility doesn't fix a ceiling under 1,000 feet." },
        { say: "Yes, 10 miles is plenty", how: "bad", cash: -250, then: "You need both: 3 miles and a 1,000-foot ceiling." } ] },
    { id: "wx-cat1", fact: "cats", src: "AIM 7-1-7; FAA-H-8083-2A Fig. 2-1", quiz: true,
      q: "Ceiling 2,000 feet, visibility 10 miles. What flight category?",
      picks: [
        { say: "Marginal VFR", how: "best", cash: 120, then: "A 1,000 to 3,000 foot ceiling is marginal VFR." },
        { say: "VFR", how: "bad", cash: -100, then: "VFR needs a ceiling above 3,000 feet and over 5 miles." },
        { say: "IFR", how: "bad", cash: -100, then: "IFR is a ceiling below 1,000 feet, or under 3 miles." } ] },
    { id: "wx-cat2", fact: "cats", src: "AIM 7-1-7; FAA-H-8083-2A Fig. 2-1", quiz: true,
      q: "Ceiling 800 feet, visibility 10 miles. What flight category?",
      picks: [
        { say: "IFR", how: "best", cash: 120, then: "The worse number wins. A ceiling below 1,000 feet is IFR." },
        { say: "VFR, look at that visibility", how: "bad", cash: -100, then: "The worse number wins, and that ceiling is below 1,000 feet." } ] },
    { id: "wx-wind1", fact: "wxwind", src: "Aviation Weather Handbook 24.4.3.5; AIM 7-1-10", quiz: true,
      q: "The METAR says 18015G25KT. What's the wind?",
      picks: [
        { say: "From the south, gusting to 25", how: "best", cash: 120, then: "180 is where it comes from. G25 is the gust." },
        { say: "Toward the south, gusting to 25", how: "bad", cash: -100, then: "Wind is always named for where it comes from." } ] },
    { id: "wx-wind2", fact: "wxwind", src: "AIM 7-1-10; Aviation Weather Handbook 24.4.3.5", quiz: true,
      q: "Which wind is magnetic, like your runway numbers?",
      picks: [
        { say: "The one the ATIS says out loud", how: "best", cash: 120, then: "If you hear it, it's magnetic. If you read it, it's true." },
        { say: "The one printed in the METAR", how: "bad", cash: -100, then: "Printed METAR wind is true. The ATIS voice is magnetic." } ] },
    { id: "wx-code1", fact: "codes", src: "Aviation Weather Handbook 24.4.3.8", quiz: true,
      q: "The METAR says 4SM BR. What is BR?",
      picks: [
        { say: "Mist", how: "best", cash: 120, then: "BR is mist. Think “baby rain.”" },
        { say: "Blowing rain", how: "bad", cash: -100, then: "Rain is RA. BR is mist." } ] },
    { id: "wx-code2", fact: "codes", src: "Aviation Weather Handbook 24.4.3.8", quiz: true,
      q: "The METAR says +TSRA. What's at the field?",
      picks: [
        { say: "Thunderstorm, heavy rain", how: "best", cash: 120, then: "TS is thunderstorm, RA is rain, plus means heavy." },
        { say: "Light rain showers", how: "bad", cash: -100, then: "Plus means heavy, and TS means thunderstorm." } ] },
    { id: "wx-code3", fact: "codes", src: "Aviation Weather Handbook 24.4.3.8.2", quiz: true,
      q: "The METAR says VCTS. Where's the thunderstorm?",
      picks: [
        { say: "5 to 10 miles away", how: "best", cash: 120, then: "VC means in the vicinity. That's 5 to 10 miles." },
        { say: "Right overhead", how: "bad", cash: -100, then: "Overhead would be plain TS. VC means in the vicinity." } ] },
    { id: "wx-zulu1", fact: "zulu", src: "Aviation Weather Handbook 24.4.3.3; AIM 4-2-12", quiz: true,
      q: "It's January in Texas. Rain starts at 2100Z. What time is that?",
      picks: [
        { say: "3 PM", how: "best", cash: 120, then: "Subtract 6 hours from Zulu in Central Standard Time." },
        { say: "9 PM", how: "bad", cash: -100, then: "2100Z is Zulu. Subtract 6 hours in winter." } ] },
    { id: "wx-zulu2", fact: "zulu", src: "Aviation Weather Handbook 24.4.3.3; AIM 4-2-12", quiz: true,
      q: "A METAR is stamped 181955Z. What does the 18 mean?",
      picks: [
        { say: "The day of the month", how: "best", cash: 120, then: "First two digits are the day. Then the time." },
        { say: "6 PM", how: "bad", cash: -100, then: "The day comes first. The time here is 1955 Zulu." } ] },
    { id: "wx-spread1", fact: "spread", src: "Aviation Weather Handbook 18.1.1", quiz: true,
      q: "Sunset. Clear, calm, and the METAR shows 14/13. What's tonight's worry?",
      picks: [
        { say: "Fog", how: "best", cash: 120, then: "Temperature and dewpoint are one degree apart. Cooling air makes fog." },
        { say: "Strong wind", how: "bad", cash: -100, then: "Look at 14/13. When those two meet, fog forms." } ] },
    { id: "wx-taf1", fact: "taf", src: "Aviation Weather Handbook 27.4.2.10.1", quiz: true,
      q: "TAF: FM182100 OVC006. You land at 2200Z on the 18th. What's there?",
      picks: [
        { say: "A 600-foot overcast", how: "best", cash: 120, then: "From 2100Z on, the new weather replaces the old." },
        { say: "Whatever the line before said", how: "bad", cash: -100, then: "FM wipes out everything before it, starting at 2100Z." } ] },
    { id: "wx-taf2", fact: "taf", src: "Aviation Weather Handbook 27.4.2.10.1", quiz: true,
      q: "A TAF says 1812/1912. How long does it cover?",
      picks: [
        { say: "24 hours", how: "best", cash: 120, then: "Noon Zulu on the 18th to noon Zulu on the 19th." },
        { say: "7 hours", how: "bad", cash: -100, then: "Those are day and hour: the 18th at 12Z." } ] },
    { id: "wx-taf3", fact: "taf", src: "Aviation Weather Handbook 27.4.2.6", quiz: true,
      q: "A TAF says P6SM. What's the visibility?",
      picks: [
        { say: "More than 6 miles", how: "best", cash: 120, then: "P means plus. It's the best a TAF shows." },
        { say: "Exactly 6 miles", how: "bad", cash: -100, then: "P means plus, so more than 6 miles." } ] },
    { id: "wx-tempo1", fact: "tempo", src: "Aviation Weather Handbook 27.4.2.10.2, 27.4.2.10.3", quiz: true,
      q: "TEMPO 1820/1824 2SM TSRA. How long does each storm last?",
      picks: [
        { say: "An hour or less", how: "best", cash: 120, then: "TEMPO weather comes and goes within that time." },
        { say: "All four hours", how: "bad", cash: -100, then: "That's the window. Each spell lasts an hour or less." } ] },
    { id: "wx-tempo2", fact: "tempo", src: "Aviation Weather Handbook 27.4.2.10.2, 27.4.2.10.3", quiz: true,
      q: "The TAF says PROB30 with TSRA. What does that tell you?",
      picks: [
        { say: "30 percent chance of storms", how: "best", cash: 120, then: "PROB30 is a 30 percent chance in that window." },
        { say: "Storms in 30 minutes", how: "bad", cash: -100, then: "The 30 is percent, not minutes." } ] },
    { id: "wx-fb1", fact: "fb", src: "Aviation Weather Handbook 27.2.1.1.1", quiz: true,
      q: "Winds aloft at 6,000 feet: 2130-06. Read it.",
      picks: [
        { say: "210 degrees, 30 knots, minus 6", how: "best", cash: 120, then: "Two digits direction, two digits speed, then temperature." },
        { say: "213 degrees, 6 knots", how: "bad", cash: -100, then: "Add a zero to the direction: 21 is 210 degrees." } ] },
    { id: "wx-fb2", fact: "fb", src: "Aviation Weather Handbook 27.2.1.1.1", quiz: true,
      q: "Winds aloft at 3,000 feet: 9900. What's the wind?",
      picks: [
        { say: "Light and variable", how: "best", cash: 120, then: "9900 means under 5 knots, from no steady direction." },
        { say: "990 degrees at zero", how: "bad", cash: -100, then: "9900 is a special code for light and variable." } ] },
    { id: "wx-air1", fact: "airmet", src: "AIM 7-1-6", quiz: true,
      q: "Which AIRMET warns of moderate turbulence?",
      picks: [
        { say: "Tango", how: "best", cash: 120, then: "T for Tango, T for turbulence." },
        { say: "Sierra", how: "bad", cash: -100, then: "Sierra is IFR and hidden mountains. T is for turbulence." },
        { say: "Zulu", how: "bad", cash: -100, then: "Zulu is icing. T is for turbulence." } ] },
    { id: "wx-air2", fact: "airmet", src: "AIM 7-1-6", quiz: true,
      q: "Which AIRMET should scare a VFR pilot most about visibility?",
      picks: [
        { say: "Sierra", how: "best", cash: 120, then: "Sierra: IFR conditions, and mountains hidden by weather." },
        { say: "Tango", how: "bad", cash: -100, then: "Tango is turbulence. Sierra is low ceilings and visibility." } ] },
    { id: "wx-air3", fact: "airmet", src: "AIM 7-1-6", quiz: true,
      q: "Moderate icing is forecast. Which AIRMET?",
      picks: [
        { say: "Zulu", how: "best", cash: 120, then: "Zulu covers moderate icing and freezing levels." },
        { say: "Sierra", how: "bad", cash: -100, then: "Sierra is IFR. Think Zulu, below zero." } ] },
    { id: "wx-sig1", fact: "sigmet", src: "AIM 7-1-6", quiz: true,
      q: "Severe icing, no thunderstorms. Which advisory comes out?",
      picks: [
        { say: "SIGMET", how: "best", cash: 120, then: "Severe, but not from storms, makes it a SIGMET." },
        { say: "AIRMET", how: "bad", cash: -100, then: "AIRMETs cover moderate icing. Severe gets a SIGMET." },
        { say: "Convective SIGMET", how: "bad", cash: -100, then: "Convective means thunderstorms. There are none here." } ] },
    { id: "wx-sig2", fact: "sigmet", src: "AIM 7-1-6", quiz: true,
      q: "Severe turbulence in clear air. Which advisory?",
      picks: [
        { say: "SIGMET", how: "best", cash: 120, then: "Severe turbulence without thunderstorms is a SIGMET." },
        { say: "AIRMET Tango", how: "bad", cash: -100, then: "Tango is moderate. Severe moves up to a SIGMET." } ] },
    { id: "wx-conv1", fact: "conv", src: "AIM 7-1-6", quiz: true,
      q: "A line of thunderstorms is moving in. Which advisory?",
      picks: [
        { say: "Convective SIGMET", how: "best", cash: 120, then: "Convective means thunderstorms. Lines of them always count." },
        { say: "SIGMET", how: "bad", cash: -100, then: "Over the lower 48, storms get their own: Convective SIGMET." },
        { say: "AIRMET Tango", how: "bad", cash: -100, then: "AIRMETs cover moderate hazards. Storm lines are far worse." } ] },
    { id: "wx-conv2", fact: "conv", src: "AIM 7-1-6", quiz: true,
      q: "A Convective SIGMET says only “line of storms.” What else is implied?",
      picks: [
        { say: "Severe turbulence, ice, wind shear", how: "best", cash: 120, then: "Every Convective SIGMET implies all three, even if not listed." },
        { say: "Nothing. It lists it all", how: "bad", cash: -100, then: "Severe turbulence, severe icing and wind shear always come with it." } ] },
    { id: "wx-pirep1", fact: "pirep", src: "Aviation Weather Handbook 24.5.1", quiz: true,
      q: "You see a pilot report marked UUA. What does it mean?",
      picks: [
        { say: "Urgent", how: "best", cash: 120, then: "UUA is urgent, like severe turbulence or hail." },
        { say: "Routine", how: "bad", cash: -100, then: "Routine is UA. The extra U means urgent." } ] },
    { id: "wx-pirep2", fact: "pirep", src: "Aviation Weather Handbook 24.5.1", quiz: true,
      q: "Bumps were forecast. Your ride was smooth. Report it?",
      picks: [
        { say: "Yes, good news helps too", how: "best", cash: 120, then: "Reports of good conditions help pilots and forecasters." },
        { say: "No, only report trouble", how: "bad", cash: -100, then: "Any report helps, good or bad." } ] },
    { id: "wx-brief1", fact: "brief", src: "AIM 7-1-5", quiz: true,
      q: "You leave in 8 hours. Which briefing do you ask for?",
      picks: [
        { say: "Outlook", how: "best", cash: 120, then: "Outlook is for trips six or more hours away." },
        { say: "Abbreviated", how: "bad", cash: -100, then: "That one updates an earlier briefing. This is outlook time." },
        { say: "Standard", how: "bad", cash: -100, then: "Get that one closer to departure. First, the outlook." } ] },
    { id: "wx-brief2", fact: "brief", src: "AIM 7-1-5", quiz: true,
      q: "You got a full briefing earlier. You just want the changes.",
      picks: [
        { say: "Abbreviated", how: "best", cash: 120, then: "Abbreviated updates what you already have." },
        { say: "Outlook", how: "bad", cash: -100, then: "Outlook is for trips six or more hours away." } ] },
    { id: "wx-outlook1", fact: "outlook", src: "Aviation Weather Handbook 27.17.1", quiz: true,
      q: "Trip is in five days. What shows the severe storm risk?",
      picks: [
        { say: "Convective Outlook", how: "best", cash: 120, then: "It covers storm risk for the next eight days." },
        { say: "Convective SIGMET", how: "bad", cash: -100, then: "Those cover storms happening now, not five days out." } ] },
    { id: "wx-storm1", fact: "storm20", src: "AIM 7-1-27", quiz: true,
      q: "Severe storm ahead. How wide do you go around it?",
      picks: [
        { say: "At least 20 miles", how: "best", cash: 120, then: "Hail and turbulence reach far outside the cloud." },
        { say: "5 miles is plenty", how: "bad", cash: -100, then: "Too close. The FAA says at least 20 miles." } ] },
    { id: "wx-storm2", fact: "storm20", src: "AIM 7-1-27",
      q: "You can see clear sky on the far side of a storm. Fly under it?",
      picks: [
        { say: "No, go around", how: "best", cash: 120, then: "Turbulence and wind shear can hide under a storm." },
        { say: "Yes, I can see through", how: "bad", risky: true, cash: -250, then: "Seeing through doesn't make it safe. Wind shear hides there." } ] },
    { id: "wx-lift1", fact: "lift", src: "Aviation Weather Handbook 22.2", quiz: true,
      q: "Air is humid and unstable. What's missing for a thunderstorm?",
      picks: [
        { say: "Something to lift the air", how: "best", cash: 120, then: "Moisture, unstable air and lift. A front can do it." },
        { say: "Cold ground", how: "bad", cash: -100, then: "The third ingredient is lift, like a front." } ] },
    { id: "wx-stage1", fact: "stages", src: "Aviation Weather Handbook 22.3", quiz: true,
      q: "Rain just reached the ground under a building storm. Which stage?",
      picks: [
        { say: "Mature, the dangerous one", how: "best", cash: 120, then: "Rain at the ground marks the mature stage. Hazards peak." },
        { say: "Dissipating, it's dying", how: "bad", cash: -100, then: "It isn't dying yet. Rain reaching the ground means mature." } ] },
    { id: "wx-micro1", fact: "micro", src: "Aviation Weather Handbook 22.7.3",
      q: "Virga above the runway, and a ring of blowing dust. Take off?",
      picks: [
        { say: "Wait. That's microburst territory", how: "best", cash: 120, then: "Those are classic microburst clues. Most last 5 to 15 minutes." },
        { say: "Go. No rain on the ground", how: "bad", risky: true, cash: -250, then: "Dry microbursts exist. Virga and dust rings are the clues." } ] },
    { id: "wx-radar1", fact: "radar", src: "AIM 7-1-27",
      q: "Tablet radar shows a gap in the storms. It says 2 minutes old.",
      picks: [
        { say: "Go around the whole area", how: "best", cash: 120, then: "The real picture may be 15 to 20 minutes older." },
        { say: "Shoot the gap", how: "bad", risky: true, cash: -250, then: "The gap may be gone. That picture can be old." } ] },
    { id: "wx-ice1", fact: "ice", src: "Aviation Weather Handbook 20.3", quiz: true,
      q: "You drift near a cloud. It's minus 5 outside. What's the risk inside?",
      picks: [
        { say: "Ice on the wings", how: "best", cash: 120, then: "Liquid water plus below freezing means structural ice." },
        { say: "None. It's too cold for ice", how: "bad", cash: -100, then: "Cloud drops can stay liquid below freezing, then freeze on you." } ] },
    { id: "wx-ice2", fact: "ice", src: "Aviation Weather Handbook 20.3", quiz: true,
      q: "Which ice is more dangerous?",
      picks: [
        { say: "Clear ice", how: "best", cash: 120, then: "It spreads, disrupts airflow, and is hard to see." },
        { say: "Rime ice", how: "bad", cash: -100, then: "Rime is rough and milky. Clear ice is worse." } ] },
    { id: "wx-frost1", fact: "frost", src: "Aviation Weather Handbook 20.3.10",
      q: "Cold morning. Thin frost on the wings. The renter is in a hurry.",
      picks: [
        { say: "Clean it off first", how: "best", cash: 120, then: "Thin frost can cut lift by 30 percent." },
        { say: "It'll blow off on takeoff", how: "bad", risky: true, cash: -250, then: "Don't bet on it. Thin frost can cut lift 30 percent." } ] },
    { id: "wx-front1", fact: "fronts", src: "Aviation Weather Handbook 11.3", quiz: true,
      q: "A cold front just went through. What do you expect?",
      picks: [
        { say: "Clearing, cooler, gusty", how: "best", cash: 120, then: "Fast fronts often clear quickly and leave gusty wind." },
        { say: "Days of low clouds and drizzle", how: "bad", cash: -100, then: "That's more like a warm front." } ] },
    { id: "wx-front2", fact: "fronts", src: "Aviation Weather Handbook 11.3", quiz: true,
      q: "A warm front is coming. What weather leads it in?",
      picks: [
        { say: "Low clouds, rain, poor visibility", how: "best", cash: 120, then: "Warm fronts are slow, with wide layers of cloud." },
        { say: "A quick line of storms, then clear", how: "bad", cash: -100, then: "That's more like a cold front." } ] },
    { id: "wx-stable1", fact: "stable", src: "PHAK Ch. 12", quiz: true,
      q: "Puffy clouds, bumps, and you can see forever. What kind of air?",
      picks: [
        { say: "Unstable", how: "best", cash: 120, then: "Rising air makes bumps and showers, and clears the haze." },
        { say: "Stable", how: "bad", cash: -100, then: "Stable air is smooth, with haze or flat clouds." } ] },
    { id: "wx-stable2", fact: "stable", src: "PHAK Ch. 12", quiz: true,
      q: "Smooth ride, but hazy with flat gray clouds. What kind of air?",
      picks: [
        { say: "Stable", how: "best", cash: 120, then: "Stable air stays put, so it traps the haze." },
        { say: "Unstable", how: "bad", cash: -100, then: "Unstable air is bumpy, with good visibility." } ] },
    { id: "wx-fog1", fact: "fogs", src: "Aviation Weather Handbook 18.1.1.1", quiz: true,
      q: "Clear, calm night over damp ground. Which fog shows up?",
      picks: [
        { say: "Radiation fog", how: "best", cash: 120, then: "The ground cools, and chills the air above it." },
        { say: "Advection fog", how: "bad", cash: -100, then: "That one needs moist air moving over a colder surface." } ] },
    { id: "wx-fog2", fact: "fogs", src: "Aviation Weather Handbook 18.1.1.1", quiz: true,
      q: "Moist Gulf air blows over cold winter ground. Which fog?",
      picks: [
        { say: "Advection fog", how: "best", cash: 120, then: "Moving moist air over cold ground. It can last." },
        { say: "Radiation fog", how: "bad", cash: -100, then: "That one likes calm, clear nights. This air is moving." } ] },
    { id: "wx-iso1", fact: "isobars", src: "PHAK Ch. 12; Aviation Weather Handbook 25.2.3", quiz: true,
      q: "On the surface chart, isobars are packed tight. What do you expect?",
      picks: [
        { say: "Strong wind", how: "best", cash: 120, then: "Close isobars mean pressure changes fast, so wind is strong." },
        { say: "Calm air", how: "bad", cash: -100, then: "Widely spaced isobars mean light wind. These are tight." } ] },
    { id: "wx-gfa1", fact: "gfa", src: "Aviation Weather Handbook 28.2", quiz: true,
      q: "You want clouds, visibility, ice and wind forecasts on one map.",
      picks: [
        { say: "Open the GFA", how: "best", cash: 120, then: "Graphical Forecasts for Aviation, at aviationweather.gov." },
        { say: "Open the TAF", how: "bad", cash: -100, then: "A TAF covers just one airport, in code." } ] },
    { id: "wx-must1", fact: "must", src: "14 CFR 91.103(a)",
      q: "A renter is flying to Waco. Sky is blue. Must they check weather?",
      picks: [
        { say: "Yes, reports and forecasts", how: "best", cash: 120, then: "Any flight away from the airport area requires both." },
        { say: "No, it's a clear VFR day", how: "bad", cash: -250, then: "It's still required for any flight leaving the airport area." } ] },
    { id: "wx-mins1", fact: "mins", src: "FAA-H-8083-2A Ch. 2",
      q: "Your own limit is a 3,000-foot ceiling. Today it's 2,000. Legal, though.",
      picks: [
        { say: "Stay home", how: "best", cash: 120, then: "Your limits are for exactly this moment." },
        { say: "Legal is legal. Go", how: "bad", risky: true, cash: -250, then: "Legal, but you set that number for a reason." } ] },
    { id: "wx-vnr1", fact: "vnr", src: "AIM 7-1-5", quiz: true,
      q: "The briefer says “VFR flight not recommended.” What does that mean?",
      picks: [
        { say: "It's advice. I decide", how: "best", cash: 120, then: "The final call is always the pilot's. Take it seriously." },
        { say: "I'm not allowed to go", how: "bad", cash: -100, then: "It's advice only. But find out why they said it." } ] },
    { id: "wx-wave1", fact: "wave", src: "Aviation Weather Handbook 16.2", quiz: true,
      q: "Strong wind across a mountain ridge. Where's the worst turbulence?",
      picks: [
        { say: "Downwind, near or below the ridge", how: "best", cash: 120, then: "Rotors form there, with severe to extreme turbulence." },
        { say: "Upwind side", how: "bad", cash: -100, then: "The danger is downwind, where rotors form." } ] },
    { id: "xc-vfrfuel1", fact: "vfrfuel", src: "14 CFR 91.151(a)", quiz: true,
      q: "Night VFR trip, 2 hours long. What's the least fuel you need?",
      picks: [
        { say: "2 hours 45 minutes", how: "best", cash: 120, then: "Night adds 45 minutes after your first landing." },
        { say: "2 hours 30 minutes", how: "bad", cash: -100, then: "That's the day rule. Night needs 45 minutes." } ] },
    { id: "xc-vfrfuel2", fact: "vfrfuel", src: "14 CFR 91.151(a)", quiz: true,
      q: "Day VFR trip, 1:40 long. You have 2:00 of fuel. Legal?",
      picks: [
        { say: "No", how: "best", cash: 120, then: "That's 20 minutes to spare. Day VFR needs 30." },
        { say: "Yes", how: "bad", cash: -100, then: "Only 20 minutes to spare. Day VFR needs 30." } ] },
    { id: "xc-vfrfuel3", fact: "vfrfuel", src: "14 CFR 91.151(a)", quiz: true,
      q: "The fuel reserve is figured at which speed?",
      picks: [
        { say: "Normal cruising speed", how: "best", cash: 120, then: "The rule says normal cruising speed, after wind and weather." },
        { say: "Slowest possible speed", how: "bad", cash: -100, then: "The rule says normal cruising speed." } ] },
    { id: "xc-gallons1", fact: "gallons", src: "PHAK Ch. 16", quiz: true,
      q: "A plane burns 10 gallons an hour. How much for 2.5 hours?",
      picks: [
        { say: "25 gallons", how: "best", cash: 120, then: "Hours times gallons per hour. Then add the reserve." },
        { say: "12.5 gallons", how: "bad", cash: -100, then: "Multiply: 2.5 times 10 is 25." } ] },
    { id: "xc-gallons2", fact: "gallons", src: "PHAK Ch. 16", quiz: true,
      q: "36 usable gallons, burning 12 an hour. How long until empty?",
      picks: [
        { say: "3 hours", how: "best", cash: 120, then: "Usable gallons divided by gallons per hour." },
        { say: "2 hours", how: "bad", cash: -100, then: "Divide 36 by 12. That's 3 hours." } ] },
    { id: "xc-gallons3", fact: "gallons", src: "PHAK Ch. 16", quiz: true,
      q: "3 hours of fuel. The flight now takes 2:25. Legal at night?",
      picks: [
        { say: "No", how: "best", cash: 120, then: "That leaves 35 minutes. Night needs 45." },
        { say: "Yes", how: "bad", cash: -100, then: "It leaves 35 minutes. Night needs 45." } ] },
    { id: "xc-speed1", fact: "speed", src: "PHAK Ch. 16", quiz: true,
      q: "150 nautical miles at 100 knots groundspeed. How long?",
      picks: [
        { say: "1 hour 30 minutes", how: "best", cash: 120, then: "150 divided by 100 is 1.5 hours." },
        { say: "1 hour 50 minutes", how: "bad", cash: -100, then: "150 divided by 100 is 1.5. Half an hour is 30 minutes." } ] },
    { id: "xc-speed2", fact: "speed", src: "PHAK Ch. 16", quiz: true,
      q: "Checkpoints 20 miles apart took 10 minutes. What's your groundspeed?",
      picks: [
        { say: "120 knots", how: "best", cash: 120, then: "20 miles in a sixth of an hour is 120 knots." },
        { say: "200 knots", how: "bad", cash: -100, then: "Ten minutes is a sixth of an hour. 20 times 6 is 120." } ] },
    { id: "xc-gs1", fact: "gs", src: "PHAK Ch. 16", quiz: true,
      q: "True airspeed 120, straight headwind 20. What's your groundspeed?",
      picks: [
        { say: "100 knots", how: "best", cash: 120, then: "A headwind takes away. The trip gets longer." },
        { say: "140 knots", how: "bad", cash: -100, then: "That would be a tailwind. A headwind subtracts." } ] },
    { id: "xc-gs2", fact: "gs", src: "PHAK Ch. 16", quiz: true,
      q: "The headwind is stronger than forecast. What does that do to fuel?",
      picks: [
        { say: "You'll burn more on this trip", how: "best", cash: 120, then: "Lower groundspeed means more time, so more fuel." },
        { say: "Nothing changes", how: "bad", cash: -100, then: "Lower groundspeed means more time. More time burns more fuel." } ] },
    { id: "xc-headings1", fact: "headings", src: "PHAK Ch. 16", quiz: true,
      q: "You have true heading. What do you apply to get magnetic heading?",
      picks: [
        { say: "Variation", how: "best", cash: 120, then: "True, then variation, then magnetic." },
        { say: "Deviation", how: "bad", cash: -100, then: "Deviation comes last, to get compass heading." } ] },
    { id: "xc-headings2", fact: "headings", src: "PHAK Ch. 16", quiz: true,
      q: "You drew a line on the sectional. Which course did you measure?",
      picks: [
        { say: "True course", how: "best", cash: 120, then: "Charts are measured from true north." },
        { say: "Magnetic course", how: "bad", cash: -100, then: "Lines on a chart are measured from true north." } ] },
    { id: "xc-vardev1", fact: "vardev", src: "PHAK Ch. 16", quiz: true,
      q: "True course 090, variation 5 degrees east. What's the magnetic course?",
      picks: [
        { say: "085", how: "best", cash: 120, then: "East is least: subtract." },
        { say: "095", how: "bad", cash: -100, then: "East is least. Subtract, don't add." } ] },
    { id: "xc-vardev2", fact: "vardev", src: "PHAK Ch. 16", quiz: true,
      q: "Where do you find your compass deviation?",
      picks: [
        { say: "On the card near the compass", how: "best", cash: 120, then: "Every airplane is a little different, so each has a card." },
        { say: "On the sectional chart", how: "bad", cash: -100, then: "The chart shows variation. Deviation is on the compass card." } ] },
    { id: "xc-eta1", fact: "eta", src: "AIM 4-2-12", quiz: true,
      q: "Leave at 1 PM in January. Fly 1:30. Your arrival in Zulu?",
      picks: [
        { say: "2030Z", how: "best", cash: 120, then: "2:30 PM is 1430. Add 6 hours in winter." },
        { say: "1930Z", how: "bad", cash: -100, then: "2:30 PM is 1430. Winter adds 6 hours, not 5." } ] },
    { id: "xc-eta2", fact: "eta", src: "AIM 4-2-12", quiz: true,
      q: "Same trip in July, on daylight time. Land at 2:30 PM. Zulu?",
      picks: [
        { say: "1930Z", how: "best", cash: 120, then: "Daylight time in Texas: add 5 hours." },
        { say: "2030Z", how: "bad", cash: -100, then: "That's winter. In daylight time, add 5." } ] },
    { id: "xc-cruise1", fact: "cruise", src: "14 CFR 91.159(a)", quiz: true,
      q: "Magnetic course 080. Which cruising altitude is right?",
      picks: [
        { say: "5,500", how: "best", cash: 120, then: "East is odd thousands, plus 500." },
        { say: "4,500", how: "bad", cash: -100, then: "That's even, for westbound. East is odd plus 500." },
        { say: "5,000", how: "bad", cash: -100, then: "VFR adds 500 feet. East is odd plus 500." } ] },
    { id: "xc-cruise2", fact: "cruise", src: "14 CFR 91.159(a)", quiz: true,
      q: "The VFR cruising altitude rule starts how high?",
      picks: [
        { say: "More than 3,000 feet above the ground", how: "best", cash: 120, then: "Above the surface, not sea level." },
        { say: "More than 3,000 feet above sea level", how: "bad", cash: -100, then: "It's above the surface, so it changes with the ground." } ] },
    { id: "xc-cruise3", fact: "cruise", src: "14 CFR 91.159(a)", quiz: true,
      q: "The VFR cruising altitude rule uses which direction?",
      picks: [
        { say: "Magnetic course", how: "best", cash: 120, then: "Course, not heading. Magnetic, not true." },
        { say: "True heading", how: "bad", cash: -100, then: "It's course, not heading. And magnetic, not true." } ] },
    { id: "xc-minalt1", fact: "minalt", src: "14 CFR 91.119(a), (b), (c)", quiz: true,
      q: "A 400-foot tower stands 1,500 feet from your route over town. How high?",
      picks: [
        { say: "1,400 feet above the ground", how: "best", cash: 120, then: "It's within 2,000 feet, so add 1,000 to it." },
        { say: "1,000 feet above the ground", how: "bad", cash: -100, then: "It's 1,000 above the highest obstacle within 2,000 feet." } ] },
    { id: "xc-minalt2", fact: "minalt", src: "14 CFR 91.119(a), (b), (c)", quiz: true,
      q: "Over farmland, not a town, what's the usual minimum altitude?",
      picks: [
        { say: "500 feet above the surface", how: "best", cash: 120, then: "And high enough to land safely if the engine quits." },
        { say: "1,000 feet above the surface", how: "bad", cash: -100, then: "That's for towns, above the highest obstacle. Here it's 500." } ] },
    { id: "xc-pilotage1", fact: "pilotage", src: "PHAK Ch. 16", quiz: true,
      q: "You match a lake and a highway to your chart. That's called?",
      picks: [
        { say: "Pilotage", how: "best", cash: 120, then: "Landmarks and checkpoints." },
        { say: "Dead reckoning", how: "bad", cash: -100, then: "That's math: time, speed, distance and heading." } ] },
    { id: "xc-pilotage2", fact: "pilotage", src: "PHAK Ch. 16", quiz: true,
      q: "Which makes a better checkpoint?",
      picks: [
        { say: "A lake beside a highway crossing", how: "best", cash: 120, then: "Prominent, and other features confirm it." },
        { say: "One small road", how: "bad", cash: -100, then: "Pick something prominent that other features can confirm." } ] },
    { id: "xc-fplan1", fact: "fplan", src: "AIM 5-1-5", quiz: true,
      q: "What does an active VFR flight plan get you?",
      picks: [
        { say: "Search and rescue if you don't arrive", how: "best", cash: 120, then: "That's the whole point of it." },
        { say: "Traffic advisories from ATC", how: "bad", cash: -100, then: "That's flight following. A flight plan is for search and rescue." } ] },
    { id: "xc-fplan2", fact: "fplan", src: "AIM 5-1-5", quiz: true,
      q: "Which VFR trip requires a filed and activated flight plan?",
      picks: [
        { say: "One to another country", how: "best", cash: 120, then: "Within the continental U.S. it's normally optional." },
        { say: "One over 50 miles", how: "bad", cash: -100, then: "Distance doesn't matter. International flights require it." } ] },
    { id: "xc-planparts1", fact: "planparts", src: "14 CFR 91.153(a)", quiz: true,
      q: "How do you give fuel on a VFR flight plan?",
      picks: [
        { say: "In hours", how: "best", cash: 120, then: "Searchers need to know how long you could fly." },
        { say: "In gallons", how: "bad", cash: -100, then: "The rule says the amount of fuel in hours." } ] },
    { id: "xc-planparts2", fact: "planparts", src: "14 CFR 91.153(a)", quiz: true,
      q: "Which speed goes in the flight plan?",
      picks: [
        { say: "True airspeed", how: "best", cash: 120, then: "True airspeed at your cruising altitude." },
        { say: "Groundspeed", how: "bad", cash: -100, then: "The rule asks for true airspeed at your cruising altitude." } ] },
    { id: "xc-planopen1", fact: "planopen", src: "AIM 5-1-5", quiz: true,
      q: "You filed. The tower cleared you for takeoff. Is your flight plan open?",
      picks: [
        { say: "No, open it with Flight Service", how: "best", cash: 120, then: "Towers don't automatically activate VFR flight plans." },
        { say: "Yes, the tower opened it", how: "bad", cash: -100, then: "Towers don't do that. You open it with Flight Service." } ] },
    { id: "xc-planopen2", fact: "planopen", src: "AIM 5-1-5", quiz: true,
      q: "Who do you talk to about opening a VFR flight plan?",
      picks: [
        { say: "Flight Service", how: "best", cash: 120, then: "Opening it is your job, not the tower's." },
        { say: "Ground control", how: "bad", cash: -100, then: "Flight Service handles VFR flight plans." } ] },
    { id: "xc-planclose1", fact: "planclose", src: "AIM 5-1-14", quiz: true,
      q: "You landed and forgot to close your flight plan. What happens?",
      picks: [
        { say: "Search and rescue starts", how: "best", cash: 120, then: "It starts if you haven't closed within 30 minutes after ETA." },
        { say: "It closes itself", how: "bad", cash: -100, then: "It doesn't. After 30 minutes past ETA, a search starts." } ] },
    { id: "xc-planclose2", fact: "planclose", src: "AIM 5-1-14", quiz: true,
      q: "You land at a tower airport. Who closes your VFR flight plan?",
      picks: [
        { say: "You do", how: "best", cash: 120, then: "The tower doesn't even know you have one." },
        { say: "The tower", how: "bad", cash: -100, then: "Towers don't close them automatically. Call Flight Service." } ] },
    { id: "xc-icept1", fact: "icept", src: "AIM 5-6-13", quiz: true,
      q: "You're intercepted. Nobody is on your frequency. Where do you call?",
      picks: [
        { say: "121.5", how: "best", cash: 120, then: "Give your identity, position and nature of the flight." },
        { say: "122.8", how: "bad", cash: -100, then: "The guard frequency is 121.5." } ] },
    { id: "xc-icept2", fact: "icept", src: "AIM 5-6-13", quiz: true,
      q: "You're intercepted. ATC hasn't given you a code. What do you squawk?",
      picks: [
        { say: "7700", how: "best", cash: 120, then: "7700, unless ATC tells you otherwise." },
        { say: "1200", how: "bad", cash: -100, then: "Intercepted aircraft squawk 7700 unless ATC says otherwise." } ] },
    { id: "xc-isignal1", fact: "isignal", src: "AIM 5-6-14", quiz: true,
      q: "The intercepting jet rocks its wings, then turns left. You should?",
      picks: [
        { say: "Rock your wings and follow", how: "best", cash: 120, then: "It means you've been intercepted, follow me." },
        { say: "Turn right, away from it", how: "bad", cash: -100, then: "Rocking wings means follow me. Rock yours and follow." } ] },
    { id: "xc-isignal2", fact: "isignal", src: "AIM 5-6-14", quiz: true,
      q: "The jet breaks away in a sharp climbing turn. What does it mean?",
      picks: [
        { say: "You may proceed", how: "best", cash: 120, then: "Rock your wings to show you understood." },
        { say: "Follow me", how: "bad", cash: -100, then: "Follow me is rocking wings. A breakaway means you may go." } ] },
    { id: "xc-rarea1", fact: "rarea", src: "14 CFR 91.133(a); AIM 3-4-3", quiz: true,
      q: "A restricted area on your route is active. No permission. What now?",
      picks: [
        { say: "Go around it", how: "best", cash: 120, then: "It can hide artillery, gunnery or missiles." },
        { say: "Fly through, watching carefully", how: "bad", cash: -100, then: "The hazards are often invisible. You need permission." } ] },
    { id: "xc-rarea2", fact: "rarea", src: "14 CFR 91.133(a); AIM 3-4-3", quiz: true,
      q: "Whose permission lets you into a restricted area?",
      picks: [
        { say: "The using or controlling agency", how: "best", cash: 120, then: "The rule names the agency, not the nearest airport." },
        { say: "Any airport manager", how: "bad", cash: -100, then: "It has to be the using or controlling agency." } ] },
    { id: "xc-moa1", fact: "moa", src: "AIM 3-4-5", quiz: true,
      q: "Your VFR route crosses an active MOA. Do you need permission?",
      picks: [
        { say: "No, but use extreme caution", how: "best", cash: 120, then: "Call the controlling agency for traffic advisories first." },
        { say: "Yes, a clearance", how: "bad", cash: -100, then: "VFR needs none. Restricted areas are the ones needing permission." } ] },
    { id: "xc-moa2", fact: "moa", src: "AIM 3-4-5", quiz: true,
      q: "Who can tell you if an MOA is active right now?",
      picks: [
        { say: "Flight Service, within 100 miles of it", how: "best", cash: 120, then: "Status changes often, so check close to the time." },
        { say: "Nobody, always assume it's off", how: "bad", cash: -100, then: "Any Flight Service Station within 100 miles can tell you." } ] },
    { id: "xc-walert1", fact: "walert", src: "AIM 3-4-4; AIM 3-4-6", quiz: true,
      q: "Your chart shows an alert area ahead. What's in there?",
      picks: [
        { say: "Lots of training, so look carefully", how: "best", cash: 120, then: "You may enter. Everyone shares collision avoidance." },
        { say: "Missiles, so stay out", how: "bad", cash: -100, then: "That's a restricted area. Alert areas are busy, not forbidden." } ] },
    { id: "xc-walert2", fact: "walert", src: "AIM 3-4-4; AIM 3-4-6", quiz: true,
      q: "Where would you find a warning area?",
      picks: [
        { say: "Off the coast", how: "best", cash: 120, then: "They start 3 nautical miles out from the coast." },
        { say: "Over a big city", how: "bad", cash: -100, then: "They start 3 nautical miles out from the coast." } ] },
    { id: "xc-tfr1", fact: "tfr", src: "14 CFR 91.137(a), (b); AIM 3-5-3", quiz: true,
      q: "How would you learn about a TFR on your route?",
      picks: [
        { say: "By checking NOTAMs", how: "best", cash: 120, then: "They're issued by NOTAM, and they can appear quickly." },
        { say: "By looking at a paper chart", how: "bad", cash: -100, then: "They're temporary. NOTAMs tell you." } ] },
    { id: "xc-tfr2", fact: "tfr", src: "14 CFR 91.137(a), (b); AIM 3-5-3", quiz: true,
      q: "A wildfire TFR sits on your route. Your trip isn't fire relief.",
      picks: [
        { say: "Plan around it", how: "best", cash: 120, then: "It protects the firefighting aircraft and you." },
        { say: "Fly over quickly", how: "bad", cash: -100, then: "You can't just cross it. Plan around it." } ] },
    { id: "xc-notam1", fact: "notam", src: "AIM 5-1-3", quiz: true,
      q: "Your destination's only runway closed this morning. Where is that posted?",
      picks: [
        { say: "In a NOTAM", how: "best", cash: 120, then: "NOTAMs cover what's changed or temporary." },
        { say: "On the sectional chart", how: "bad", cash: -100, then: "A chart can't show today's changes. NOTAMs do." } ] },
    { id: "xc-notam2", fact: "notam", src: "AIM 5-1-3", quiz: true,
      q: "You checked NOTAMs for both airports. What else needs checking?",
      picks: [
        { say: "The route, by ATC center", how: "best", cash: 120, then: "Center NOTAMs include flight restrictions and airspace." },
        { say: "Nothing else", how: "bad", cash: -100, then: "Check center NOTAMs too. They include TFRs along the way." } ] },
    { id: "xc-charts1", fact: "charts", src: "AIM 9-1-5", quiz: true,
      q: "How often is a sectional chart revised?",
      picks: [
        { say: "Every 56 days", how: "best", cash: 120, then: "Airspace and frequencies change. Check the dates." },
        { say: "Once a year", how: "bad", cash: -100, then: "It's every 56 days. Check the dates." } ] },
    { id: "xc-charts2", fact: "charts", src: "AIM 9-1-5", quiz: true,
      q: "You're landing near Houston's Class B. Which chart gives more detail?",
      picks: [
        { say: "The terminal area chart", how: "best", cash: 120, then: "Larger scale, made for flying near Class B and C." },
        { say: "The sectional", how: "bad", cash: -100, then: "The terminal area chart has a larger scale." } ] },
    { id: "xc-chsupp1", fact: "chsupp", src: "AIM 9-1-5", quiz: true,
      q: "Where do you look up which fuel an airport sells?",
      picks: [
        { say: "Chart Supplement", how: "best", cash: 120, then: "It also has hours, runway widths and lighting codes." },
        { say: "METAR", how: "bad", cash: -100, then: "That's weather. Airport details are in the Chart Supplement." } ] },
    { id: "xc-chsupp2", fact: "chsupp", src: "AIM 9-1-5", quiz: true,
      q: "What will the Chart Supplement tell you that a sectional can't?",
      picks: [
        { say: "Hours of operation and lighting codes", how: "best", cash: 120, then: "It holds data that's hard to draw on a chart." },
        { say: "Today's weather", how: "bad", cash: -100, then: "It holds airport details, not today's weather." } ] },
    { id: "xc-follow1", fact: "follow", src: "AIM 4-1-15", quiz: true,
      q: "You're on flight following. Who must see and avoid other airplanes?",
      picks: [
        { say: "You", how: "best", cash: 120, then: "ATC helps, but the job stays yours." },
        { say: "ATC", how: "bad", cash: -100, then: "They only help. See and avoid stays yours." } ] },
    { id: "xc-follow2", fact: "follow", src: "AIM 4-1-15", quiz: true,
      q: "On flight following, you want to climb 2,000 feet. What do you do?",
      picks: [
        { say: "Tell the controller", how: "best", cash: 120, then: "Tell them when you change your VFR cruising altitude." },
        { say: "Just climb", how: "bad", cash: -100, then: "You may be VFR, but tell the controller first." } ] },
    { id: "xc-follow3", fact: "follow", src: "AIM 4-1-15", quiz: true,
      q: "ATC ends your flight following. What code do you set?",
      picks: [
        { say: "1200", how: "best", cash: 120, then: "That's the VFR code." },
        { say: "7700", how: "bad", cash: -100, then: "That's for emergencies. VFR is 1200." } ] },
    { id: "xc-efb1", fact: "efb", src: "AC 91-78A 9.1", quiz: true,
      q: "Can your tablet replace paper charts on a private flight?",
      picks: [
        { say: "Yes, if the data is current", how: "best", cash: 120, then: "You check that it's current and valid." },
        { say: "No, paper is required", how: "bad", cash: -100, then: "It can replace paper, if the information is current." } ] },
    { id: "xc-efb2", fact: "efb", src: "AC 91-78A 9.1", quiz: true,
      q: "Your tablet shows a moving map. Can it replace required navigation equipment?",
      picks: [
        { say: "No", how: "best", cash: 120, then: "It replaces paper, never required equipment." },
        { say: "Yes", how: "bad", cash: -100, then: "It can replace paper, not equipment the rules require." } ] },
    { id: "xc-pave1", fact: "pave", src: "FAA-H-8083-2A Ch. 3", quiz: true,
      q: "Family is waiting for you and the weather is getting worse. Which PAVE letter?",
      picks: [
        { say: "E, external pressures", how: "best", cash: 120, then: "It can make you ignore the other three." },
        { say: "P, pilot", how: "bad", cash: -100, then: "The people waiting are the pressure. That's E." } ] },
    { id: "xc-pave2", fact: "pave", src: "FAA-H-8083-2A Ch. 3", quiz: true,
      q: "In PAVE, where do terrain and airspace go?",
      picks: [
        { say: "V, environment", how: "best", cash: 120, then: "Along with weather, airports and time of day." },
        { say: "A, aircraft", how: "bad", cash: -100, then: "Terrain and airspace are environment, the V." } ] },
    { id: "as-clsA1", fact: "clsA", src: "14 CFR 91.135(a); AIM 3-2-2", quiz: true,
      q: "Beautiful clear day. Can you cruise VFR at 18,500 feet?",
      picks: [
        { say: "No", how: "best", cash: 120, then: "That's Class A. It's IFR only, even in clear skies." },
        { say: "Yes, if it stays clear", how: "bad", cash: -100, then: "Class A starts at 18,000 feet. IFR only." } ] },
    { id: "as-clsA2", fact: "clsA", src: "14 CFR 91.135(a); AIM 3-2-2", quiz: true,
      q: "Which airspace is never drawn on your sectional?",
      picks: [
        { say: "Class A", how: "best", cash: 120, then: "You just have to know it starts at 18,000 feet." },
        { say: "Class C", how: "bad", cash: -100, then: "Class C is drawn in magenta. Class A isn't shown." } ] },
    { id: "as-clsB1", fact: "clsB", src: "14 CFR 91.131(a)(1); AIM 3-2-3", quiz: true,
      q: "Houston Approach says, “radar contact.” Can you enter Class B?",
      picks: [
        { say: "No, wait for a clearance", how: "best", cash: 120, then: "You need to hear that you're cleared into Class B." },
        { say: "Yes, they're talking to you", how: "bad", cash: -100, then: "That works for Class C. Class B needs a clearance." } ] },
    { id: "as-clsB2", fact: "clsB", src: "14 CFR 91.131(a)(1); AIM 3-2-3", quiz: true,
      q: "What must you hear before entering Class B?",
      picks: [
        { say: "Cleared into the Class B", how: "best", cash: 120, then: "Talking isn't enough. You need the clearance." },
        { say: "Your callsign", how: "bad", cash: -100, then: "That's enough for C and D. B needs a clearance." } ] },
    { id: "as-clsB3", fact: "clsB", src: "14 CFR 91.131(a)(1); AIM 3-2-3", quiz: true,
      q: "You want no part of Class B today. What works?",
      picks: [
        { say: "Fly below its floor", how: "best", cash: 120, then: "Below, above or outside. No clearance needed there." },
        { say: "Fly through quickly", how: "bad", cash: -100, then: "Any time inside needs a clearance." } ] },
    { id: "as-clsBgear1", fact: "clsBgear", src: "14 CFR 91.131(b)(1), (c)(2), (d)", quiz: true,
      q: "Which pilot certificate lets you fly in Class B without extra endorsements?",
      picks: [
        { say: "Private", how: "best", cash: 120, then: "Students, sport and recreational pilots have extra requirements." },
        { say: "Student", how: "bad", cash: -100, then: "Students need special training and endorsements first." } ] },
    { id: "as-clsBgear2", fact: "clsBgear", src: "14 CFR 91.131(b)(1), (c)(2), (d)", quiz: true,
      q: "VFR into Class B. Do you need a VOR?",
      picks: [
        { say: "No", how: "best", cash: 120, then: "The VOR or RNAV rule there is for IFR." },
        { say: "Yes", how: "bad", cash: -100, then: "That's only for IFR in Class B." } ] },
    { id: "as-clsC1", fact: "clsC", src: "14 CFR 91.130(c)(1); AIM 3-2-4", quiz: true,
      q: "Approach says: “Three Four Alpha, stand by.” That's you. Enter Class C?",
      picks: [
        { say: "Yes", how: "best", cash: 120, then: "They used your callsign. Communication is established." },
        { say: "No, wait for a clearance", how: "bad", cash: -100, then: "Class C needs communication, not a clearance. Callsign used means yes." } ] },
    { id: "as-clsC2", fact: "clsC", src: "14 CFR 91.130(c)(1); AIM 3-2-4", quiz: true,
      q: "Approach says: “Aircraft calling, stand by.” Enter Class C?",
      picks: [
        { say: "No", how: "best", cash: 120, then: "They didn't use your callsign. Stay outside." },
        { say: "Yes", how: "bad", cash: -100, then: "No callsign means communication isn't established yet." } ] },
    { id: "as-clsC3", fact: "clsC", src: "14 CFR 91.130(c)(1); AIM 3-2-4", quiz: true,
      q: "Who do you call before entering Class C?",
      picks: [
        { say: "Approach control", how: "best", cash: 120, then: "Its frequency is on the chart, in a magenta box." },
        { say: "Ground control", how: "bad", cash: -100, then: "Ground handles taxiing. Call approach before you enter." } ] },
    { id: "as-clsCsize1", fact: "clsCsize", src: "AIM 3-2-4", quiz: true,
      q: "How high does Class C usually go?",
      picks: [
        { say: "4,000 feet above the airport", how: "best", cash: 120, then: "The chart gives it in feet above sea level." },
        { say: "10,000 feet above sea level", how: "bad", cash: -100, then: "That's typical of Class B. Class C is about 4,000 above." } ] },
    { id: "as-clsD1", fact: "clsD", src: "14 CFR 91.129(c)(1); AIM 3-2-5", quiz: true,
      q: "Who do you call before entering Class D to land?",
      picks: [
        { say: "The tower", how: "best", cash: 120, then: "Call early enough that you're answered before the edge." },
        { say: "Ground", how: "bad", cash: -100, then: "Ground is for taxiing. Call the tower before you enter." } ] },
    { id: "as-clsD2", fact: "clsD", src: "14 CFR 91.129(c)(1); AIM 3-2-5", quiz: true,
      q: "Does Class D by itself require a transponder?",
      picks: [
        { say: "No, just a two-way radio", how: "best", cash: 120, then: "Other nearby airspace might, like a 30-mile veil." },
        { say: "Yes", how: "bad", cash: -100, then: "Class D needs a radio. A, B and C need the transponder." } ] },
    { id: "as-clsD3", fact: "clsD", src: "14 CFR 91.129(c)(1); AIM 3-2-5", quiz: true,
      q: "How high does Class D usually go?",
      picks: [
        { say: "2,500 feet above the airport", how: "best", cash: 120, then: "Check the chart. It shows the top above sea level." },
        { say: "4,000 feet above the airport", how: "bad", cash: -100, then: "That's Class C. Class D is usually 2,500." } ] },
    { id: "as-partD1", fact: "partD", src: "AIM 3-2-5", quiz: true,
      q: "Tower's closed. How do you find out what airspace it is now?",
      picks: [
        { say: "Chart Supplement", how: "best", cash: 120, then: "It will say other times Class E, or Class G." },
        { say: "It's still Class D", how: "bad", cash: -100, then: "No tower, no Class D. It becomes E or G." } ] },
    { id: "as-clsE1", fact: "clsE", src: "AIM 3-2-6", quiz: true,
      q: "You're cruising VFR through Class E. Who must you talk to?",
      picks: [
        { say: "Nobody", how: "best", cash: 120, then: "No radio call is required, but flight following is smart." },
        { say: "Center", how: "bad", cash: -100, then: "Class E requires no communication for VFR." } ] },
    { id: "as-clsE2", fact: "clsE", src: "AIM 3-2-6", quiz: true,
      q: "Class E is which kind of airspace?",
      picks: [
        { say: "Controlled", how: "best", cash: 120, then: "A, B, C, D and E are controlled. G isn't." },
        { say: "Uncontrolled", how: "bad", cash: -100, then: "Only Class G is uncontrolled." } ] },
    { id: "as-clsG1", fact: "clsG", src: "AIM 3-3-1", quiz: true,
      q: "Which airspace is uncontrolled?",
      picks: [
        { say: "Class G", how: "best", cash: 120, then: "It's whatever hasn't been made A through E." },
        { say: "Class E", how: "bad", cash: -100, then: "Class E is controlled, even though you needn't call." } ] },
    { id: "as-overlap1", fact: "overlap", src: "AIM 3-1-3", quiz: true,
      q: "Class C and Class D overlap on your route. Whose rules?",
      picks: [
        { say: "Class C", how: "best", cash: 120, then: "The stricter airspace wins. Closer to A is stricter." },
        { say: "Class D", how: "bad", cash: -100, then: "The stricter one wins, and that's Class C." } ] },
    { id: "as-wxb1", fact: "wxb", src: "14 CFR 91.155(a)", quiz: true,
      q: "In Class B, how far must you stay from clouds?",
      picks: [
        { say: "Just clear of them", how: "best", cash: 120, then: "Plus 3 miles visibility. ATC separates everyone there." },
        { say: "500 below, 1,000 above", how: "bad", cash: -100, then: "That's Class C, D and most E. Class B: clear of clouds." } ] },
    { id: "as-wx1521", fact: "wx152", src: "14 CFR 91.155(a)", quiz: true,
      q: "Class E, 4,500 feet. How far below a cloud must you stay?",
      picks: [
        { say: "500 feet", how: "best", cash: 120, then: "1,000 above, 500 below, 2,000 beside." },
        { say: "1,000 feet", how: "bad", cash: -100, then: "That's above. Below a cloud, it's 500 feet." } ] },
    { id: "as-wx1522", fact: "wx152", src: "14 CFR 91.155(a)", quiz: true,
      q: "Class D. How far to the side of a cloud?",
      picks: [
        { say: "2,000 feet", how: "best", cash: 120, then: "1,000 above, 500 below, 2,000 beside." },
        { say: "500 feet", how: "bad", cash: -100, then: "That's below a cloud. Beside, it's 2,000 feet." } ] },
    { id: "as-wx1523", fact: "wx152", src: "14 CFR 91.155(a)", quiz: true,
      q: "Class E below 10,000 feet. How much visibility for VFR?",
      picks: [
        { say: "3 miles", how: "best", cash: 120, then: "3 miles, and 1,000, 500, 2,000 from clouds." },
        { say: "1 mile", how: "bad", cash: -100, then: "That's daytime Class G. Class E needs 3." } ] },
    { id: "as-wxhi1", fact: "wxhi", src: "14 CFR 91.155(a)", quiz: true,
      q: "VFR at 11,500 feet in Class E. How much visibility?",
      picks: [
        { say: "5 miles", how: "best", cash: 120, then: "And 1,000 above, 1,000 below, 1 mile beside." },
        { say: "3 miles", how: "bad", cash: -100, then: "That's below 10,000 feet. Up here it's 5." } ] },
    { id: "as-wxg1", fact: "wxg", src: "14 CFR 91.155(a)", quiz: true,
      q: "Daytime, Class G, 800 feet above the ground. Minimum visibility?",
      picks: [
        { say: "1 mile", how: "best", cash: 120, then: "And clear of clouds. Legal, but hardly comfortable." },
        { say: "3 miles", how: "bad", cash: -100, then: "That's at night. By day down low, it's 1." } ] },
    { id: "as-wxg2", fact: "wxg", src: "14 CFR 91.155(a)", quiz: true,
      q: "Night, Class G, 800 feet above the ground. Minimum visibility?",
      picks: [
        { say: "3 miles", how: "best", cash: 120, then: "And 1,000 above, 500 below, 2,000 beside." },
        { say: "1 mile", how: "bad", cash: -100, then: "That's the daytime number. At night it's 3." } ] },
    { id: "as-svfr1", fact: "svfr", src: "14 CFR 91.157(b), (c); AIM 4-4-6", quiz: true,
      q: "Class D airport, 2 miles visibility, clear of clouds. How might you leave VFR?",
      picks: [
        { say: "Ask for special VFR", how: "best", cash: 120, then: "With a clearance you need 1 mile, clear of clouds." },
        { say: "Just go, it's 2 miles", how: "bad", cash: -100, then: "Class D needs 3 miles, unless you're cleared special VFR." } ] },
    { id: "as-svfr2", fact: "svfr", src: "14 CFR 91.157(b), (c); AIM 4-4-6", quiz: true,
      q: "Special VFR needs how much visibility?",
      picks: [
        { say: "1 mile", how: "best", cash: 120, then: "Plus a clearance, and stay clear of clouds." },
        { say: "3 miles", how: "bad", cash: -100, then: "That's normal VFR. Special VFR needs 1 mile." } ] },
    { id: "as-svfrn1", fact: "svfrn", src: "14 CFR 91.157(b)(4)", quiz: true,
      q: "It's after sunset. You have no instrument rating. Special VFR?",
      picks: [
        { say: "Not allowed", how: "best", cash: 120, then: "Night special VFR needs a rating and an IFR-equipped airplane." },
        { say: "Fine with a clearance", how: "bad", cash: -100, then: "A clearance isn't enough at night. You need the rating." } ] },
    { id: "as-modec1", fact: "modec", src: "14 CFR 91.215(b)(1), (b)(2), (b)(4), (b)(5)(i)", quiz: true,
      q: "Small airport, 20 miles from Houston's main airport. Transponder required?",
      picks: [
        { say: "Yes", how: "best", cash: 120, then: "Within 30 miles of the main Class B airports." },
        { say: "No, it's a small airport", how: "bad", cash: -100, then: "The 30-mile ring covers it, right down to the ground." } ] },
    { id: "as-modec2", fact: "modec", src: "14 CFR 91.215(b)(1), (b)(2), (b)(4), (b)(5)(i)", quiz: true,
      q: "You cross above Class C, at 6,000 feet. Transponder required?",
      picks: [
        { say: "Yes", how: "best", cash: 120, then: "Above Class C, up to 10,000 feet, it's required." },
        { say: "No, you're above it", how: "bad", cash: -100, then: "It's required above B and C too, up to 10,000." } ] },
    { id: "as-adsb1", fact: "adsb", src: "14 CFR 91.225(d), (f)", quiz: true,
      q: "Your airplane has ADS-B Out. Flying far from any big airport. On or off?",
      picks: [
        { say: "On", how: "best", cash: 120, then: "If you have it, it transmits at all times." },
        { say: "Off, it isn't required here", how: "bad", cash: -100, then: "If it's installed, the rule says keep it transmitting." } ] },
    { id: "as-adsb2", fact: "adsb", src: "14 CFR 91.225(d), (f)", quiz: true,
      q: "You fly 5 miles offshore over the Gulf at 4,500 feet. ADS-B Out?",
      picks: [
        { say: "Required", how: "best", cash: 120, then: "Over the Gulf it's required from 3,000 feet up." },
        { say: "Not required", how: "bad", cash: -100, then: "The Gulf has its own rule: 3,000 feet and up." } ] },
    { id: "as-speed2001", fact: "speed200", src: "14 CFR 91.117(a), (b), (c)", quiz: true,
      q: "Speed limit in the airspace underneath Class B?",
      picks: [
        { say: "200 knots", how: "best", cash: 120, then: "And 250 knots below 10,000 feet in general." },
        { say: "250 knots", how: "bad", cash: -100, then: "That's the general limit. Under Class B it's 200." } ] },
    { id: "as-lines1", fact: "lines", src: "FAA Chart Users' Guide pp. 16, 17, 26, 27", quiz: true, pic: "b",
      q: "Which airspace is this?",
      picks: [
        { say: "Class B", how: "best", cash: 120, then: "Solid blue. You need a clearance." },
        { say: "Class D", how: "bad", cash: -100, then: "Class D is a dashed blue line. This one's solid." } ] },
    { id: "as-lines2", fact: "lines", src: "FAA Chart Users' Guide pp. 16, 17, 26, 27", quiz: true, pic: "c",
      q: "Which airspace is this?",
      picks: [
        { say: "Class C", how: "best", cash: 120, then: "Solid magenta. Talk to approach first." },
        { say: "Class E", how: "bad", cash: -100, then: "Class E at the surface is dashed. This one's solid." } ] },
    { id: "as-lines3", fact: "lines", src: "FAA Chart Users' Guide pp. 16, 17, 26, 27", quiz: true, pic: "d",
      q: "Which airspace is this?",
      picks: [
        { say: "Class D", how: "best", cash: 120, then: "Dashed blue. Talk to the tower first." },
        { say: "Class B", how: "bad", cash: -100, then: "Class B is a solid blue line. This one's dashed." } ] },
    { id: "as-lines4", fact: "lines", src: "FAA Chart Users' Guide pp. 16, 17, 26, 27", quiz: true, pic: "e",
      q: "Which airspace is this?",
      picks: [
        { say: "Class E, from the surface", how: "best", cash: 120, then: "Dashed magenta. No radio call needed when VFR." },
        { say: "Class C", how: "bad", cash: -100, then: "Class C is solid magenta. This one's dashed." } ] },
    { id: "as-fade1", fact: "fade", src: "FAA Chart Users' Guide p. 17", quiz: true, pic: "m7",
      q: "Inside this faded magenta band, where does Class E start?",
      picks: [
        { say: "700 feet above the ground", how: "best", cash: 120, then: "Below that, it's Class G." },
        { say: "At the surface", how: "bad", cash: -100, then: "That's a dashed magenta line. Faded means 700 feet." } ] },
    { id: "as-chalt1", fact: "chalt", src: "FAA Chart Users' Guide p. 16", quiz: true, pic: "balt",
      q: "You see this inside Class B. Which altitude keeps you underneath it?",
      picks: [
        { say: "1,500 feet", how: "best", cash: 120, then: "The floor is 2,000 feet above sea level." },
        { say: "2,500 feet", how: "bad", cash: -100, then: "The bottom number is the floor: 2,000. You'd be inside." } ] },
    { id: "as-chalt2", fact: "chalt", src: "FAA Chart Users' Guide p. 16", quiz: true, pic: "dalt",
      q: "This is the top of a Class D. How high is it?",
      picks: [
        { say: "3,000 feet above sea level", how: "best", cash: 120, then: "Add two zeros. Charts use sea level altitudes." },
        { say: "3,000 feet above the ground", how: "bad", cash: -100, then: "The number is above sea level, not the ground." } ] },
    { id: "as-mef1", fact: "mef", src: "FAA Chart Users' Guide p. 12", quiz: true, pic: "mef",
      q: "What does this big number mean?",
      picks: [
        { say: "Highest thing here: 12,500 feet", how: "best", cash: 120, then: "Terrain and obstacles, above sea level, rounded up." },
        { say: "Fly exactly 12,500 feet", how: "bad", cash: -100, then: "It's the highest obstacle or terrain. Stay well above it." } ] },
    { id: "as-towers1", fact: "towers", src: "FAA Chart Users' Guide p. 11", quiz: true, pic: "tower",
      q: "How tall is this tower, from the ground?",
      picks: [
        { say: "394 feet", how: "best", cash: 120, then: "Parentheses are above ground. 1,473 is above sea level." },
        { say: "1,473 feet", how: "bad", cash: -100, then: "That's its top above sea level. Parentheses give the height." } ] },
    { id: "as-aptsym1", fact: "aptsym", src: "FAA Chart Users' Guide pp. 14, 15", quiz: true, pic: "aptb",
      q: "What does this airport have?",
      picks: [
        { say: "A control tower", how: "best", cash: 120, then: "Blue has a tower. Magenta doesn't." },
        { say: "No tower", how: "bad", cash: -100, then: "Blue means tower. Magenta means no tower." } ] },
    { id: "as-aptsym2", fact: "aptsym", src: "FAA Chart Users' Guide pp. 14, 15", quiz: true, pic: "aptm",
      q: "What do the little ticks around this airport mean?",
      picks: [
        { say: "Fuel is available", how: "best", cash: 120, then: "Check the Chart Supplement for types and hours." },
        { say: "It has four runways", how: "bad", cash: -100, then: "Ticks mean fuel. The lines inside show the runways." } ] },
    { id: "as-turns1", fact: "turns", src: "14 CFR 91.126(b)(1); FAA Chart Users' Guide p. 16", quiz: true,
      q: "The chart says RP 18. You're landing on runway 18. Pattern turns?",
      picks: [
        { say: "Right", how: "best", cash: 120, then: "RP means right pattern for that runway." },
        { say: "Left", how: "bad", cash: -100, then: "Left is normal, but RP 18 means right for 18." } ] },
    { id: "as-sfra1", fact: "sfra", src: "AIM 3-5-7; AIM 3-5-8", quiz: true,
      q: "You plan a trip near Washington, DC. What's different there?",
      picks: [
        { say: "Special rules and training", how: "best", cash: 120, then: "It's a Special Flight Rules Area." },
        { say: "Nothing, just call the tower", how: "bad", cash: -100, then: "It has its own rules, and required training." } ] },
    { id: "pf-densalt1", fact: "densalt", src: "PHAK Ch. 11", quiz: true,
      q: "Same airport, same airplane. Which takeoff needs more runway?",
      picks: [
        { say: "A hot July afternoon", how: "best", cash: 120, then: "Hot air is thin. The airplane acts like it's higher up." },
        { say: "A cold January morning", how: "bad", cash: -100, then: "Cold air is dense. That's a shorter takeoff." } ] },
    { id: "pf-densalt2", fact: "densalt", src: "PHAK Ch. 11", quiz: true,
      q: "Density altitude is pressure altitude corrected for what?",
      picks: [
        { say: "Temperature", how: "best", cash: 120, then: "Hotter than standard means higher density altitude." },
        { say: "Wind", how: "bad", cash: -100, then: "Wind changes your distance, but not the air's density." } ] },
    { id: "pf-palt1", fact: "palt", src: "PHAK Ch. 11", quiz: true,
      q: "How do you read pressure altitude in the cockpit?",
      picks: [
        { say: "Set the altimeter to 29.92", how: "best", cash: 120, then: "Write down today's setting first, so you can put it back." },
        { say: "Set the field elevation", how: "bad", cash: -100, then: "That gives you today's altimeter setting instead." } ] },
    { id: "pf-palt2", fact: "palt", src: "PHAK Ch. 11", quiz: true,
      q: "Today's altimeter setting is 29.70. Pressure altitude compared to field elevation?",
      picks: [
        { say: "Higher", how: "best", cash: 120, then: "Low pressure means thinner air, like being higher." },
        { say: "Lower", how: "bad", cash: -100, then: "Pressure below 29.92 puts pressure altitude above the field." } ] },
    { id: "pf-hhh1", fact: "hhh", src: "PHAK Ch. 11", quiz: true,
      q: "Which air is thinner?",
      picks: [
        { say: "Warm and humid", how: "best", cash: 120, then: "Water vapor is lighter than air, and heat spreads air out." },
        { say: "Cold and dry", how: "bad", cash: -100, then: "That's the densest air. Airplanes love it." } ] },
    { id: "pf-hhh2", fact: "hhh", src: "PHAK Ch. 11", quiz: true,
      q: "It's muggy. Your takeoff chart doesn't mention humidity. What do you do?",
      picks: [
        { say: "Expect a longer takeoff", how: "best", cash: 120, then: "No rule of thumb covers humidity. Leave extra room." },
        { say: "Ignore it, it's not on the chart", how: "bad", cash: -100, then: "Humid air still costs performance. Leave extra room." } ] },
    { id: "pf-thin1", fact: "thin", src: "PHAK Ch. 11", quiz: true,
      q: "High, hot airport. What indicated airspeed do you lift off at?",
      picks: [
        { say: "The same as always", how: "best", cash: 120, then: "The number is the same. You're going faster over the ground." },
        { say: "A faster one", how: "bad", cash: -100, then: "Indicated speed doesn't change. True airspeed does." } ] },
    { id: "pf-isa1", fact: "isa", src: "PHAK Ch. 11", quiz: true,
      q: "What's the standard temperature at sea level?",
      picks: [
        { say: "15 degrees Celsius", how: "best", cash: 120, then: "That's 59 Fahrenheit." },
        { say: "59 degrees Celsius", how: "bad", cash: -100, then: "It's 59 Fahrenheit, which is 15 Celsius." } ] },
    { id: "pf-isa2", fact: "isa", src: "PHAK Ch. 11", quiz: true,
      q: "What's the standard temperature at 2,000 feet?",
      picks: [
        { say: "About 11 degrees Celsius", how: "best", cash: 120, then: "Start at 15. Lose 2 for every 1,000 feet." },
        { say: "About 19 degrees Celsius", how: "bad", cash: -100, then: "It gets colder going up. 15 minus 4 is 11." } ] },
    { id: "pf-preper1", fact: "preper", src: "14 CFR 91.103(b)", quiz: true,
      q: "Staying in the pattern. Must you know your takeoff and landing distances?",
      picks: [
        { say: "Yes, for any flight", how: "best", cash: 120, then: "Runway lengths too. Weather reports are for trips away." },
        { say: "No, only for long trips", how: "bad", cash: -100, then: "Distances and runway lengths are required for any flight." } ] },
    { id: "pf-charts21", fact: "charts2", src: "PHAK Ch. 11", quiz: true,
      q: "The chart says 1,400 feet. Your airplane is 50 years old. Plan on?",
      picks: [
        { say: "More than 1,400", how: "best", cash: 120, then: "Charts came from a new airplane in good working order." },
        { say: "Exactly 1,400", how: "bad", cash: -100, then: "That was a new airplane. Add a margin." } ] },
    { id: "pf-charts22", fact: "charts2", src: "PHAK Ch. 11", quiz: true,
      q: "Today is 25 degrees. The chart shows 20 and 30. Safe shortcut?",
      picks: [
        { say: "Use the 30 degree number", how: "best", cash: 120, then: "Rounding to the worse condition builds in margin." },
        { say: "Use the 20 degree number", how: "bad", cash: -100, then: "That promises less runway than you'll really need." } ] },
    { id: "pf-windto1", fact: "windto", src: "PHAK Ch. 11", quiz: true,
      q: "You lift off at 60 knots. What does a 6-knot tailwind do?",
      picks: [
        { say: "Adds about a fifth more runway", how: "best", cash: 120, then: "Ten percent of your speed adds about 21 percent." },
        { say: "Hardly anything", how: "bad", cash: -100, then: "It's only 6 knots, but it adds about 21 percent." } ] },
    { id: "pf-windto2", fact: "windto", src: "PHAK Ch. 11", quiz: true,
      q: "Why does a headwind shorten takeoff?",
      picks: [
        { say: "You need less groundspeed", how: "best", cash: 120, then: "The wind already gives you some of your airspeed." },
        { say: "The engine makes more power", how: "bad", cash: -100, then: "Power is the same. You start with free airspeed." } ] },
    { id: "pf-fastland1", fact: "fastland", src: "PHAK Ch. 11", quiz: true,
      q: "You should land at 60 knots, but you're at 66. Extra landing distance?",
      picks: [
        { say: "About 20 percent", how: "best", cash: 120, then: "Energy goes up with the square of the speed." },
        { say: "About 10 percent", how: "bad", cash: -100, then: "Distance grows faster than speed does. About 20." } ] },
    { id: "pf-fastland2", fact: "fastland", src: "PHAK Ch. 11", quiz: true,
      q: "Short runway. You're fast and already past a third of it. Best choice?",
      picks: [
        { say: "Go around", how: "best", cash: 120, then: "Extra speed and lost runway add up fast." },
        { say: "Brake hard and make it work", how: "bad", cash: -100, then: "That's how airplanes run off the end." } ] },
    { id: "pf-heavy1", fact: "heavy", src: "PHAK Ch. 11; PHAK Ch. 10", quiz: true,
      q: "You load 10 percent more weight. How much longer is takeoff?",
      picks: [
        { say: "At least 21 percent", how: "best", cash: 120, then: "Heavier means slower to speed up, and a faster liftoff." },
        { say: "About 5 percent", how: "bad", cash: -100, then: "That's the change in liftoff speed, not distance." } ] },
    { id: "pf-heavy2", fact: "heavy", src: "PHAK Ch. 11; PHAK Ch. 10", quiz: true,
      q: "Under max weight, hot day, short grass strip. Good to go?",
      picks: [
        { say: "Run the numbers first", how: "best", cash: 120, then: "Legal weight can still be too heavy for that runway." },
        { say: "Yes, we're under max weight", how: "bad", cash: -100, then: "Max weight doesn't promise you enough runway." } ] },
    { id: "pf-heavy3", fact: "heavy", src: "PHAK Ch. 11; PHAK Ch. 10", quiz: true,
      q: "What happens to your stall speed when you're heavy?",
      picks: [
        { say: "It goes up", how: "best", cash: 120, then: "More weight needs more lift, so you stall sooner." },
        { say: "It goes down", how: "bad", cash: -100, then: "Lighter airplanes stall slower. Heavy ones stall faster." } ] },
    { id: "pf-slope1", fact: "slope", src: "PHAK Ch. 11", quiz: true,
      q: "Landing on a runway that slopes downhill. What happens?",
      picks: [
        { say: "You roll farther", how: "best", cash: 120, then: "Good for takeoff, bad for landing." },
        { say: "You stop sooner", how: "bad", cash: -100, then: "That's uphill. Downhill stretches your landing." } ] },
    { id: "pf-slope2", fact: "slope", src: "PHAK Ch. 11", quiz: true,
      q: "Where do you look up a runway's surface and slope?",
      picks: [
        { say: "Chart Supplement", how: "best", cash: 120, then: "It lists the surface, and the slope if there is one." },
        { say: "The METAR", how: "bad", cash: -100, then: "That's weather. Runway facts are in the Chart Supplement." } ] },
    { id: "pf-hydro1", fact: "hydro", src: "PHAK Ch. 11", quiz: true,
      q: "Tire pressure is 36 psi. At what speed can hydroplaning start?",
      picks: [
        { say: "54 knots", how: "best", cash: 120, then: "9 times the square root of 36." },
        { say: "36 knots", how: "bad", cash: -100, then: "Take the square root first: 6. Then multiply by 9." } ] },
    { id: "pf-xwind1", fact: "xwind", src: "PHAK Ch. 11", quiz: true,
      q: "Runway 17, wind 140 at 25. About how much crosswind?",
      picks: [
        { say: "13 knots", how: "best", cash: 120, then: "30 degrees off gives about half the wind sideways." },
        { say: "25 knots", how: "bad", cash: -100, then: "That's only if it blew straight across." } ] },
    { id: "pf-wbmath1", fact: "wbmath", src: "PHAK Ch. 10", quiz: true,
      q: "A 50-pound bag sits 100 inches from the datum. What's its moment?",
      picks: [
        { say: "5,000", how: "best", cash: 120, then: "Weight times arm: 50 times 100." },
        { say: "150", how: "bad", cash: -100, then: "Multiply, don't add. 50 times 100." } ] },
    { id: "pf-wbmath2", fact: "wbmath", src: "PHAK Ch. 10", quiz: true,
      q: "You have total weight and total moment. How do you get CG?",
      picks: [
        { say: "Moment divided by weight", how: "best", cash: 120, then: "It gives inches from the datum." },
        { say: "Weight divided by moment", how: "bad", cash: -100, then: "Flip it. Moment divided by weight gives inches." } ] },
    { id: "pf-wbterms1", fact: "wbterms", src: "PHAK Ch. 10", quiz: true,
      q: "How much does 30 gallons of gas weigh?",
      picks: [
        { say: "180 pounds", how: "best", cash: 120, then: "Gasoline is 6 pounds per gallon." },
        { say: "30 pounds", how: "bad", cash: -100, then: "Gas is 6 pounds a gallon. 30 times 6." } ] },
    { id: "pf-wbterms2", fact: "wbterms", src: "PHAK Ch. 10", quiz: true,
      q: "Max weight 2,400. Empty weight 1,500. What's the useful load?",
      picks: [
        { say: "900 pounds", how: "best", cash: 120, then: "That's people, bags and fuel together." },
        { say: "3,900 pounds", how: "bad", cash: -100, then: "Subtract. What's left is what you can add." } ] },
    { id: "pf-fullseats1", fact: "fullseats", src: "PHAK Ch. 10", quiz: true,
      q: "Four adults, bags, full tanks. You're 90 pounds over. Best fix?",
      picks: [
        { say: "Carry less fuel and plan a stop", how: "best", cash: 120, then: "Fifteen gallons less is 90 pounds." },
        { say: "Go. Ninety pounds is nothing", how: "bad", cash: -100, then: "Over the limit isn't legal, and it isn't safe." } ] },
    { id: "pf-cgaft1", fact: "cgaft", src: "PHAK Ch. 10; PHAK Ch. 5", quiz: true,
      q: "Which is harder to recover from a stall?",
      picks: [
        { say: "Tail heavy", how: "best", cash: 120, then: "An aft CG makes it harder to get the nose down." },
        { say: "Nose heavy", how: "bad", cash: -100, then: "Nose heavy is hard to flare, but tail heavy is worse." } ] },
    { id: "pf-cgaft2", fact: "cgaft", src: "PHAK Ch. 10; PHAK Ch. 5", quiz: true,
      q: "You're tail heavy. Who should sit up front?",
      picks: [
        { say: "The heaviest passenger", how: "best", cash: 120, then: "Moving weight forward moves the balance point forward." },
        { say: "The lightest passenger", how: "bad", cash: -100, then: "That leaves the weight in back. Put heavy people forward." } ] },
    { id: "pf-cgfwd1", fact: "cgfwd", src: "PHAK Ch. 10; PHAK Ch. 5", quiz: true,
      q: "CG is too far forward. Where will you notice it most?",
      picks: [
        { say: "In the landing flare", how: "best", cash: 120, then: "You may run out of elevator to raise the nose." },
        { say: "In cruise, it goes faster", how: "bad", cash: -100, then: "Nose heavy cruises slower. The tail pushes down harder." } ] },
    { id: "pf-shift1", fact: "shift", src: "PHAK Ch. 10", quiz: true,
      q: "Weight is fine. CG is slightly too far back. What's the fix?",
      picks: [
        { say: "Move a bag forward", how: "best", cash: 120, then: "Same weight, better balance. Then run the numbers again." },
        { say: "Add a bag in the back", how: "bad", cash: -100, then: "That makes it more tail heavy." } ] },
    { id: "pf-limits1", fact: "limits", src: "14 CFR 91.9(a); PHAK Ch. 9", quiz: true,
      q: "A placard says “No spins.” Is that advice or a rule?",
      picks: [
        { say: "A rule", how: "best", cash: 120, then: "You must follow markings, placards and the flight manual." },
        { say: "Advice", how: "bad", cash: -100, then: "Placards are operating limitations. 91.9 makes you follow them." } ] },
    { id: "pf-asi1", fact: "asi", src: "PHAK Ch. 9", quiz: true, pic: "asi",
      q: "When may you fly in the yellow arc?",
      picks: [
        { say: "Smooth air only", how: "best", cash: 120, then: "And only with caution. Bumps can overstress the airplane." },
        { say: "Any time, it's just faster", how: "bad", cash: -100, then: "Yellow is for smooth air only." } ] },
    { id: "pf-asi2", fact: "asi", src: "PHAK Ch. 9", quiz: true, pic: "asi",
      q: "What is the white arc for?",
      picks: [
        { say: "Flaps", how: "best", cash: 120, then: "The top of it is the fastest you may fly with flaps." },
        { say: "Normal cruising", how: "bad", cash: -100, then: "That's green. White is the flap range." } ] },
    { id: "pf-asi3", fact: "asi", src: "PHAK Ch. 9", quiz: true, pic: "asi",
      q: "The slow end of the green arc is which speed?",
      picks: [
        { say: "Stall speed, flaps up", how: "best", cash: 120, then: "At maximum weight. That's Vs1." },
        { say: "Stall speed, landing flaps", how: "bad", cash: -100, then: "That's the slow end of the white arc." } ] },
    { id: "pf-vxvy1", fact: "vxvy", src: "PHAK Ch. 11", quiz: true,
      q: "Trees at the end of a short runway. Which climb speed?",
      picks: [
        { say: "Vx", how: "best", cash: 120, then: "Best angle. The most height in the least distance." },
        { say: "Vy", how: "bad", cash: -100, then: "Best rate gets high sooner, but uses more ground." } ] },
    { id: "pf-vxvy2", fact: "vxvy", src: "PHAK Ch. 11", quiz: true,
      q: "No obstacles. Which speed gets you to altitude in the least time?",
      picks: [
        { say: "Vy", how: "best", cash: 120, then: "Best rate is the most height per minute." },
        { say: "Vx", how: "bad", cash: -100, then: "Best angle is for clearing obstacles." } ] },
    { id: "pf-va1", fact: "va", src: "PHAK Ch. 8; PHAK Ch. 11", quiz: true,
      q: "You hit rough air. What speed do you want?",
      picks: [
        { say: "At or below Va", how: "best", cash: 120, then: "The wing will stall before it gets overloaded." },
        { say: "The top of the green arc", how: "bad", cash: -100, then: "That's faster than Va. Slow down in the bumps." } ] },
    { id: "pf-va2", fact: "va", src: "PHAK Ch. 8; PHAK Ch. 11", quiz: true,
      q: "You're lighter than usual. What happens to Va?",
      picks: [
        { say: "It goes down", how: "best", cash: 120, then: "Light airplanes get tossed harder by the same gust." },
        { say: "It goes up", how: "bad", cash: -100, then: "Backward from what you'd guess: lighter means lower." } ] },
    { id: "pf-va3", fact: "va", src: "PHAK Ch. 8; PHAK Ch. 11", quiz: true,
      q: "Where do you find Va?",
      picks: [
        { say: "The handbook or a placard", how: "best", cash: 120, then: "It isn't marked on the airspeed indicator." },
        { say: "A color on the airspeed indicator", how: "bad", cash: -100, then: "Va has no color. Look in the handbook." } ] },
    { id: "pf-gload1", fact: "gload", src: "PHAK Ch. 5", quiz: true,
      q: "Level turn, 60 degrees of bank. How many Gs?",
      picks: [
        { say: "2", how: "best", cash: 120, then: "The wings are holding up twice your weight." },
        { say: "1", how: "bad", cash: -100, then: "That's wings level. At 60 degrees it's double." } ] },
    { id: "pf-gload2", fact: "gload", src: "PHAK Ch. 5", quiz: true,
      q: "You bank steeply and hold altitude. Your stall speed?",
      picks: [
        { say: "Goes up", how: "best", cash: 120, then: "More load on the wing means it stalls faster." },
        { say: "Stays the same", how: "bad", cash: -100, then: "Stall speed rises with the load." } ] },
    { id: "pf-stallaoa1", fact: "stallaoa", src: "PHAK Ch. 5", quiz: true,
      q: "Can an airplane stall at 100 knots?",
      picks: [
        { say: "Yes, at any airspeed", how: "best", cash: 120, then: "Pull too much angle and the smooth airflow breaks away." },
        { say: "No, that's too fast", how: "bad", cash: -100, then: "It's about angle, not speed." } ] },
    { id: "pf-ground1", fact: "ground", src: "PHAK Ch. 5", quiz: true,
      q: "You lifted off early and it won't climb. What's going on?",
      picks: [
        { say: "You're leaving ground effect too slow", how: "best", cash: 120, then: "Drag comes back as you climb. Build speed down low first." },
        { say: "The engine is failing", how: "bad", cash: -100, then: "Maybe, but lifting off too slow does exactly this." } ] },
    { id: "pf-ground2", fact: "ground", src: "PHAK Ch. 5", quiz: true,
      q: "You're a little fast over the runway and it won't land. Why?",
      picks: [
        { say: "Ground effect", how: "best", cash: 120, then: "Less drag near the ground, so the airplane floats." },
        { say: "A tailwind is lifting you", how: "bad", cash: -100, then: "Tailwinds don't lift. Ground effect makes you float." } ] },
    { id: "pf-lefty1", fact: "lefty", src: "PHAK Ch. 5", quiz: true,
      q: "Full power, nose high, slow. Which rudder do you need?",
      picks: [
        { say: "Right", how: "best", cash: 120, then: "High power and low speed pull the nose left." },
        { say: "Left", how: "bad", cash: -100, then: "The nose already wants to go left. Use right." } ] },
    { id: "pf-backside1", fact: "backside", src: "PHAK Ch. 11", quiz: true,
      q: "Slow, nose high and sinking on short final. What do you need?",
      picks: [
        { say: "Add power", how: "best", cash: 120, then: "At this speed, pulling back only makes it worse." },
        { say: "Pull back more", how: "bad", cash: -100, then: "That adds drag and gets you closer to a stall." } ] }
  ],

  /* ============================================================
     WEATHER: one line of weather that can show up on any trip.
       bad    what it says when it's a problem
       trap   looks bad but isn't: [what it says, why it's fine]
       good   what it says when it's fine.   {d} becomes today's day
       on     trips where "bad" really is bad
       hide   trips where this line never shows
       cold   only December through February
     ============================================================ */
  weather: [
    { id: "w-ceil", fact: "ceiling", label: "METAR at our field (Class D)", src: "14 CFR 91.155(c); Aviation Weather Handbook 24.4.3.9", bad: ["10SM BKN008", "10SM OVC009", "8SM FEW004 BKN007", "6SM BR OVC006"], trap: [["10SM SCT008", "Scattered isn't a ceiling. Just stay clear of those clouds."], ["10SM FEW006 SCT009", "Few and scattered aren't a ceiling. Just stay clear of them."]], good: ["10SM BKN045", "10SM SCT035", "10SM CLR"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], why: "A ceiling under 1,000 feet stops VFR in Class D.", legal: "The 1,000-foot ceiling rule is for VFR. This trip is IFR.", fix: {say: "Wait for better weather", cost: 20} },
    { id: "w-vis", fact: "vismin", label: "METAR at our field (Class D)", src: "14 CFR 91.155(d)", bad: ["2SM BR SCT040", "2 1/2SM HZ CLR", "1 1/2SM BR CLR"], trap: [["3SM HZ SCT060", "Three miles is exactly the Class D minimum. Legal, but marginal."]], good: ["10SM SCT050", "9SM CLR"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], why: "VFR takeoffs in Class D need at least 3 miles of visibility.", legal: "The 3-mile rule is for VFR. This trip is IFR.", fix: {say: "Wait for better weather", cost: 20} },
    { id: "w-conv", fact: "conv", label: "Advisory on your route", src: "AIM 7-1-6", bad: ["Convective SIGMET"], good: ["None"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "A Convective SIGMET means dangerous storms, severe turbulence and wind shear.", fix: {say: "Wait for better weather", cost: 30} },
    { id: "w-taf", fact: "taf", label: "TAF where you land, at 2130Z", src: "Aviation Weather Handbook 27.4.2.10.1", bad: ["P6SM SKC FM{d}1900 OVC005", "P6SM SCT040 FM{d}2000 OVC004"], trap: [["P6SM SKC FM{d}2330 OVC005", "That change comes two hours after you land."]], good: ["P6SM SCT050", "P6SM SKC"], on: ["day", "lesson", "rday", "rpax"], hide: ["night", "rnsolo", "rnight", "ifr"], why: "FM means the low clouds replace the clear sky before you land.", fix: {say: "Wait for better weather", cost: 30} },
    { id: "w-air", fact: "airmet", label: "AIRMET on your route (at 4,500 feet)", src: "AIM 7-1-6", bad: ["Sierra, for IFR conditions"], trap: [["Zulu, ice 12,000 to 16,000 ft", "That ice is far above you. Zulu means icing."]], good: ["None"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "AIRMET Sierra means low ceilings or poor visibility on your route.", fix: {say: "Wait for better weather", cost: 30} },
    { id: "w-storm", fact: "storm20", label: "Severe storm, distance from route", src: "AIM 7-1-27", bad: ["8 miles", "12 miles", "15 miles"], trap: [["25 miles", "The FAA says stay at least 20 miles away. You are."]], good: ["None anywhere near"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "Stay at least 20 miles from a severe thunderstorm.", fix: {say: "Wait for better weather", cost: 30} },
    { id: "w-sig", fact: "sigmet", label: "SIGMET on your route", src: "AIM 7-1-6", bad: ["Severe turbulence", "Severe icing", "Dust storm, 1 mile visibility"], good: ["None"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "A SIGMET warns of severe weather that isn't a thunderstorm.", fix: {say: "Wait for better weather", cost: 30} },
    { id: "w-frost", fact: "frost", cold: true, label: "Wings at preflight", src: "Aviation Weather Handbook 20.3.10", bad: ["Thin layer of frost"], good: ["Clean and dry"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "Frost as thin as sandpaper can cut lift 30 percent.", fix: {say: "Clear off the frost", cost: 20} },
    { id: "w-fog", fact: "spread", needs: "night", label: "METAR where you land, clear and calm", src: "Aviation Weather Handbook 18.1.1", bad: ["Temp/dewpoint 12/12", "Temp/dewpoint 09/08"], good: ["Temp/dewpoint 18/06"], on: ["night", "rnsolo", "rnight"], hide: ["day", "lesson", "rday", "rpax", "ifr"], why: "Temperature and dewpoint that close means fog is likely.", fix: {say: "Wait for better weather", cost: 30} }
  ],

  /* route: one line on a trip about the plan itself. Same shape as weather, plus
     oops: what happens if you miss it */
  route: [
    { id: "r-fuel", fact: "vfrfuel", label: "Flight time and fuel aboard", src: "14 CFR 91.151(a)", bad: ["2:20 flight, 2:40 of fuel", "1:50 flight, 2:10 of fuel", "3:10 flight, 3:35 of fuel"], trap: [["2:10 flight, 2:40 of fuel", "Exactly 30 minutes to spare. That's the day VFR minimum."]], good: ["1:40 flight, 3:30 of fuel"], on: ["day", "lesson", "rday", "rpax"], hide: ["night", "rnsolo", "rnight", "ifr"], why: "Day VFR needs 30 minutes of fuel past the destination.", oops: "Landed on the last of the fuel", fix: { say: "Add fuel", cost: 40 } },
    { id: "r-sua", fact: "rarea", label: "Airspace on your route", src: "14 CFR 91.133(a); AIM 3-4-3", bad: ["Active restricted area", "Prohibited area"], trap: [["MOA, active", "VFR may enter an active MOA. Use extreme caution."], ["Alert area", "Alert areas are busy, not forbidden. Look around."]], good: ["Nothing special"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "You need permission to enter that area. You don't have it.", oops: "The FAA calls about your route", fix: { say: "Plan around it", cost: 20 } },
    { id: "r-nfuel", fact: "vfrfuel", needs: "night", label: "Flight time and fuel aboard", src: "14 CFR 91.151(a)", bad: ["2:00 flight, 2:35 of fuel", "1:30 flight, 2:10 of fuel"], trap: [["1:45 flight, 2:30 of fuel", "Exactly 45 minutes to spare. That's the night VFR minimum."]], good: ["1:20 flight, 3:15 of fuel"], on: ["night", "rnsolo", "rnight"], hide: ["day", "lesson", "rday", "rpax", "ifr"], why: "Night VFR needs 45 minutes of fuel past the destination.", oops: "Landed on the last of the fuel", fix: { say: "Add fuel", cost: 40 } },
    { id: "r-alt", fact: "cruise", label: "Magnetic course and altitude", src: "14 CFR 91.159(a)", bad: ["095° at 4,500 ft", "270° at 5,500 ft", "040° at 6,500 ft"], trap: [["180° at 6,500 ft", "Westbound starts at exactly 180. Even plus 500 is right."]], good: ["080° at 5,500 ft", "210° at 4,500 ft"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "East is odd thousands plus 500. West is even plus 500.", oops: "Head-on traffic at your altitude", fix: { say: "Change the altitude", cost: 0 } },
    { id: "r-tfr", fact: "tfr", label: "TFR on your route", src: "14 CFR 91.137(a), (b); AIM 3-5-3", bad: ["Chemical spill, active now"], trap: [["Ended yesterday", "That restriction is over. It doesn't affect you."]], good: ["None"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "Only relief aircraft directed by the official in charge may enter.", oops: "The FAA calls about that TFR", fix: { say: "Plan around it", cost: 20 } },
    { id: "r-plan", fact: "fplan", label: "VFR flight plan", src: "AIM 5-1-5", bad: ["Not filed"], good: ["Filed"], on: [], hide: ["ifr"], why: "", legal: "It's strongly recommended, but not normally required.", fix: { say: "File one", cost: 0 } },
    { id: "r-notam", fact: "notam", label: "NOTAMs where you land", src: "AIM 5-1-3", bad: ["Only runway closed all day"], trap: [["One of two taxiways closed", "You can still land and taxi. Good to know first."]], good: ["None"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "You can't land there today. Pick another airport.", oops: "Nowhere to land, so back home", fix: { say: "Choose another airport", cost: 20 } },
    { id: "r-ff", fact: "follow", label: "Flight following", src: "AIM 4-1-15", bad: ["Controller is too busy"], good: ["Available"], on: [], hide: ["ifr"], why: "", legal: "It's optional and depends on workload. You still look for traffic.", fix: { say: "Wait and ask again", cost: 0 } },
    { id: "a-b", fact: "clsB", label: "Class B on your route", src: "14 CFR 91.131(a)(1); AIM 3-2-3", bad: ["Flight following, no clearance"], trap: [["Route stays below its floor", "Below the floor you aren't in Class B."]], good: ["Cleared into Class B"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "Class B needs a clearance. Flight following isn't one.", oops: "ATC gives you a number to call", fix: { say: "Go around it", cost: 20 }, air: true },
    { id: "a-c", fact: "clsC", label: "Approach answers, Class C ahead", src: "14 CFR 91.130(c)(1); AIM 3-2-4", bad: ["“Aircraft calling, stand by”"], trap: [["Your callsign, “stand by”", "They used the callsign. That's enough for Class C."]], good: ["Callsign, “radar contact”"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "No callsign means you aren't in contact. Stay out of Class C.", oops: "ATC gives you a number to call", fix: { say: "Wait outside", cost: 0 }, air: true },
    { id: "a-cl", fact: "wx152", label: "Class E, clouds above your altitude", src: "14 CFR 91.155(a)", bad: ["Bases 300 feet above you", "Bases 200 feet above you"], trap: [["Bases 500 feet above you", "Exactly 500 feet below the clouds is the minimum."]], good: ["Bases 3,000 feet above you"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "In Class E, stay at least 500 feet below clouds.", oops: "A jet drops out of that cloud", fix: { say: "Plan a lower altitude", cost: 0 }, air: true },
    { id: "a-x", fact: "modec", label: "Broken transponder, 20 miles from Houston", src: "14 CFR 91.215(b)(2), (d)(2)", bad: ["ATC hasn't been asked"], trap: [["ATC approved the flight", "ATC can approve a flight with a broken transponder."]], good: ["Fixed this morning"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight"], hide: ["ifr"], why: "Within 30 miles of Houston you need it, or ATC's approval.", oops: "ATC asks where your signal is", fix: { say: "Call ATC and ask", cost: 0 }, air: true },
    { id: "a-sv", fact: "svfrn", label: "Special VFR out, no instrument rating", src: "14 CFR 91.157(b)(4)", needs: "night", bad: ["ATC might clear it"], good: ["Not needed, clear skies"], on: ["night", "rnsolo", "rnight"], hide: ["ifr"], why: "Special VFR at night needs an instrument rating and IFR airplane.", legal: "By day no rating is needed. Get the clearance first.", oops: "Lost sight of the ground", fix: { say: "Wait for clear skies", cost: 30 }, air: true },
    { id: "f-wt", fact: "limits", label: "Loaded weight (max 2,400)", src: "14 CFR 91.9(a); PHAK Ch. 9", bad: ["2,460 pounds", "2,415 pounds"], trap: [["2,400 pounds", "Right at the maximum is still inside the limit."]], good: ["2,140 pounds", "2,265 pounds"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "Over maximum weight is illegal, even by a little.", oops: "Barely cleared the trees", fix: { say: "Leave bags behind", cost: 0 }, perf: true },
    { id: "f-cg", fact: "shift", label: "CG (limits 83 to 93 inches)", src: "PHAK Ch. 10", bad: ["94.1 inches", "93.4 inches"], trap: [["92.9 inches", "It's close to the back limit, but inside it."]], good: ["88.0 inches", "86.5 inches"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "The CG is behind the back limit. Move weight forward.", oops: "The nose wouldn't come down", fix: { say: "Move bags forward", cost: 0 }, perf: true },
    { id: "f-rw", fact: "preper", label: "Takeoff needs 1,900 feet today", src: "14 CFR 91.103(b)", bad: ["Runway is 1,750 feet"], good: ["Runway is 5,000 feet", "Runway is 7,000 feet"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "You need more runway than that. Compare before every flight.", oops: "Ran off the end", fix: { say: "Use a longer runway", cost: 30 }, perf: true },
    { id: "f-da", fact: "densalt", label: "Takeoff math, 95-degree day", src: "14 CFR 91.103(b); PHAK Ch. 11", bad: ["Worked out for 59 degrees"], good: ["Worked out for 95 degrees"], on: ["day", "lesson", "rday", "rpax", "night", "rnsolo", "rnight", "ifr"], why: "Hot air is thin. Takeoff will be longer than that.", oops: "Used every foot of runway", fix: { say: "Redo the math", cost: 0 }, perf: true }
  ],

  /* ============================================================
     UPGRADES: pick one after every few good calls. You keep them.
       rent   extra pay per renter      own    extra on your own trips
       all    extra on every trip       night  extra on night trips
       smart  extra per good call       fix, fine, wait, talk, rush: times this
     ============================================================ */
  perkEvery: 5,
  perks: [
    { id: "dog", icon: "🐕", name: "Office dog", does: "Renters pay $20 more", adds: {rent: 20} },
    { id: "sign", icon: "🪧", name: "Big road sign", does: "Every trip pays $15 more", adds: {all: 15} },
    { id: "coffee", icon: "☕", name: "Fresh coffee", does: "Renters pay $20 more", adds: {rent: 20} },
    { id: "paint", icon: "🎨", name: "New paint", does: "Your own trips pay $30 more", adds: {own: 30} },
    { id: "mech", icon: "🔧", name: "Friendly mechanic", does: "Every fix costs half", adds: {fix: 0.5} },
    { id: "snack", icon: "🍫", name: "Snack machine", does: "Every good call pays $15", adds: {smart: 15} },
    { id: "sock", icon: "🎏", name: "Bigger windsock", does: "Waiting out weather is free", adds: {wait: 0} },
    { id: "chair", icon: "🪑", name: "Examiner's chair", does: "Examiner visits pay double", adds: {talk: 2} },
    { id: "insure", icon: "☂️", name: "Good insurance", does: "Fines cost half", adds: {fine: 0.5} },
    { id: "phone", icon: "☎️", name: "Second phone line", does: "More rush jobs", adds: {rush: 1.7} },
    { id: "bbq", icon: "🍖", name: "Saturday barbecue", does: "Every trip pays $20 more", adds: {all: 20} },
    { id: "soap", icon: "🧽", name: "Airplane wash", does: "Your own trips pay $30 more", adds: {own: 30} },
    { id: "car", icon: "🚗", name: "Loaner car", does: "Renters pay $30 more", adds: {rent: 30} },
    { id: "lights", icon: "💡", name: "Runway lights", does: "Night trips pay $60 more", adds: {night: 60} },
    { id: "sofa", icon: "🛋️", name: "Pilot lounge", does: "Renters pay $30 more", adds: {rent: 30} },
    { id: "shirt", icon: "👕", name: "Team shirts", does: "Every good call pays $25", adds: {smart: 25} }
  ],

  /* ============================================================
     GOALS: the steps to win, bought in this order. After the last one,
     you have won and can keep adding airplanes.
     ============================================================ */
  mission: "Turn one old airplane into a full flight school.",
  goals: [
    { id: "night", cost: 1900, name: "Night rentals", say: "Night trips pay more. Night rules apply." },
    { id: "plane", cost: 2800, name: "Second airplane", say: "Twice the trips. Twice the paperwork." },
    { id: "lesson", cost: 3800, name: "Paid lessons", say: "Your instructors teach in your airplanes. Watch the hours." },
    { id: "plane", cost: 5200, name: "Third airplane", say: "Another set of clocks starts running." },
    { id: "ifr", cost: 6800, name: "IFR rentals", say: "The best pay yet. The strictest paperwork." }
  ]
};
