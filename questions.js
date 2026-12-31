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
     events   surprises where you pick what to do
     goals    what you save up for

   Dollar amounts are made up for the game. The rules are real.
   Every fact was read in its official source on 2026-12-29.
   eCFR text was current as of 2026-12-23.
   ============================================================ */

window.CONTENT = {
  checked: "2026-12-29",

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
          a: "What I did, the date I finished, and my signature, certificate number, and kind of certificate. My signature approves it for return to service." } ] }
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
     EVENTS: pick what to do.
       how   best    legal and smart
             costly  legal, but you spent more than you had to
             bad     not legal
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
        { say: "Switch it off and go", how: "bad", cash: -250, then: "After more than 1 total hour of use, replace the battery." } ] }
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
