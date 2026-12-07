/* ==========================================================================
   EDIT THIS FILE.

   Everything the team updates week to week lives here, and every page on the
   site reads from it. You should not need to open any .html file to post an
   update.

   Timeline and journal entries sort themselves into reverse-chronological
   order, so add new entries anywhere in the array.
   ========================================================================== */

   var LAST_UPDATED = "2026-12-06";

   /* --------------------------------------------------------------- the team
      Fill in full names and @unc.edu addresses. The one-click "email the whole
      team" link on the Team page is built automatically from this list.        */
   
   var TEAM = [
     {
       name:  "Aditya Veerathu",
       role:  "Project Manager",
       email: "adivee@unc.edu",
       duties: "Runs team meetings and the schedule, tracks action items and blockers, and coordinates the coach meeting. Breaks ties when the team is split on a decision."
     },
     {
       name:  "Kevin Peng",
       role:  "Tech Lead",
       email: "kevpeng@unc.edu",
       duties: "Owns the architecture, the retrieval and guardrail design, code review standards, and the repository."
     },
     {
       name:  "Will Minor",
       role:  "Web & Documentation Lead",
       email: "wminor@unc.edu",
       duties: "Keeps this site, the journal, the timeline, and the deliverables current, and maintains the specification document alongside the rest of the team."
     },
     {
       name:  "Monish Soundarraj",
       role:  "Client Manager",
       email: "msoundar@cs.unc.edu",
       duties: "Single point of contact with the client. Sends all client correspondence, gathers requirements, and delivers the weekly written update. Also works on the backend and retrieval layer."
     }
   ];
   
   /* ------------------------------------------------------- client & faculty */
   
   var CLIENT = {
     name:  "Dr. Fei Yu",
     org:   "School of Information and Library Science, UNC-Chapel Hill",
     email: "feifei@unc.edu"
   };
   
   var FACULTY = [
     { role: "Course instructor",   name: "David Stotts", email: "stotts@cs.unc.edu" },
     { role: "Team coach / manager", name: "Vinir Rai", email: "vinirrai@unc.edu" }
   ];
   
   /* ------------------------------------------------------- regular meetings */
   
   var SCHEDULE = [
     {
       meeting: "Team working meeting",
       cadence: "Weekly, day and time to be confirmed",
       who:     "All team members",
       where:   "To be confirmed",
       tbd:     true
     },
     {
       meeting: "Coach / manager meeting",
       cadence: "Weekly, Wednesdays at 12:30 p.m.",
       who:     "All team members and the assigned coach",
       where:   "To be confirmed",
     },
     {
       meeting: "Client meeting with Dr. Fei Yu",
       cadence: "Weekly, on Wednesday or Thursday by the client's preference",
       who:     "All team members and the client",
       where:   "Zoom / SILS"
     },
     {
       meeting: "Written client update",
       cadence: "Weekly, including weeks with no live meeting. The client has asked for this explicitly",
       who:     "Sent by the Client Manager on behalf of the team",
       where:   "Email"
     },
     {
       meeting: "COMP 523 class session",
       cadence: "Per the course calendar",
       who:     "All team members",
       where:   "Per the course calendar"
     }
   ];
   
   /* ----------------------------------------------------------- deliverables
      status is one of: "done", "wip", "todo"                                   */
   
   var DELIVERABLES = [
     { name: "Project website established",                          due: "2026-09-24", status: "done", where: "This site" },
     { name: "Team information posted",                              due: "2026-09-25", status: "done", where: "Meet the Team" },
     { name: "Team rules posted",                                    due: "2026-09-25", status: "done", where: "Meet the Team" },
     { name: "Project specification",                                due: "2026-09-25", status: "done", where: "Specification" },
     { name: "Four user personas",                                   due: "2026-09-25", status: "done", where: "Specification" },
     { name: "Literature review: AI chatbots in library reference", due: "2026-10-02", status: "wip",  where: "In progress" },
     { name: "API cost estimate for the client",                     due: "2026-10-02", status: "wip",  where: "In progress" },
     { name: "Dataset received and reviewed",                        due: "2026-10-02", status: "wip",  where: "Awaiting client" },
     { name: "Platform selection evaluation",                        due: "2026-10-01", status: "done", where: "Platform Selection" },
     { name: "Architecture diagram",                                 due: "2026-10-01", status: "done", where: "Architecture" },
     { name: "XP-style system metaphor",                             due: "2026-10-01", status: "done", where: "Architecture" },
     { name: "Documentation plan published",                        due: "2026-11-06", status: "done", where: "Documentation Plan" },
     { name: "Test plan",                                            due: "2026-10-28", status: "done", where: "Test Plan" },
     { name: "Architecture and design document",                     due: "",           status: "todo", where: "Not started" },
     { name: "First working version (proof of concept)",             due: "",           status: "todo", where: "Estimated 2 to 5 weeks from kickoff" },
     { name: "Client acceptance testing",                            due: "",           status: "todo", where: "Not started" },
     { name: "Final demo and presentation",                          due: "",           status: "todo", where: "Not started" }
   ];
   
   /* --------------------------------------------------------------- timeline */
   
   var TIMELINE = [
     {
       date: "2026-12-06",
       kind: "Milestone",
       title: "COMP 523 final project submitted",
       body: "Final project hand-in for the course. The hand-in covers the presentation, working software demo, project retrospective and lessons learned, client handoff tutorial, and Ethics Assignment 2."
     },
     {
       date: "2026-12-02",
       kind: "Milestone",
       title: "Ethics Assignment published",
       body: "Wrote a report on the ethics of an assigned project, making reference to the principles of software ethics and law."
     },
     {
       date: "2026-11-20",
       kind: "Deliverable",
       title: "Client hand-off plan",
       body: "Finished hand-off plan, which describes how our system's documentation and code are to transferred to the client at the end of thes semester."
     },
     {
       date: "2026-11-16",
       kind: "Milestone",
       title: "Hand-in checklist reviewed in class",
       body: "Class session on the client videos. Went over final hand-in checklist with TA during weekly meeting."
     },
     {
       date: "2026-11-06",
       kind: "Deliverable",
       title: "Documentation plan published",
       body: "Documentation plan posted to the site ahead of the course deadline on November 13."
     },
     {
       date: "2026-10-27",
       kind: "Deliverable",
       title: "Test plan published",
       body: "Two parts: what we would test with unlimited time, and what we will test. The plan covers automated unit tests with Vitest and pytest, regression testing before every merge, manual system tests, and acceptance testing with the client on December 2."
     },
     {
       date: "2026-10-01",
       kind: "Deliverable",
       title: "Platform selection evaluation published",
       body: "Every alternative we weighed for languages, front end, back end, database, data access, the AI layer, charting, hosting, and target environment, each with pros and cons and references, plus the four constraints our client placed on us. Two decisions are recorded as still open: the model provider and the hosting provider, both of which depend on conversations with the client."
     },
     {
       date: "2026-10-01",
       kind: "Deliverable",
       title: "Architecture diagram and system metaphor published",
       body: "The system is documented as a client-server web application: a React interface in the browser, a Node.js application server, a Python AI service, and PostgreSQL. The diagram separates what we build from the three things we inherit, which are the client's dataset, the library resource websites, and the language model provider. Our metaphor is the reference desk, open at two in the morning."
     },
     {
       date: "2026-09-25",
       kind: "Deliverable",
       title: "Specification and team information published",
       body: "Requirements, four user personas, user stories, workflows, and error-handling behavior posted alongside team roles and contact information."
     },
     {
       date: "2026-09-24",
       kind: "Milestone",
       title: "Project website established",
       body: "Public project site published with navigation in the header and a page for each required section."
     },
     {
       date: "2026-09-18",
       kind: "Decision D-1",
       title: "The MVP is backed by the curated dataset; live fetching is deferred",
       body: "The first iteration uses the client's curated dataset of roughly 467 records. Real time retrieval over live library websites is deferred to a later iteration, contingent on a cost estimate the client has offered to fund."
     },
     {
       date: "2026-09-18",
       kind: "Decision D-2",
       title: "Guided navigation is modeled on the NC DMV AI agent",
       body: "The assistant gives one instruction at a time and waits for confirmation before advancing, rather than handing the user a link and a paragraph of text."
     },
     {
       date: "2026-09-18",
       kind: "Decision D-3",
       title: "Answers are governed by confidence-based guardrails",
       body: "High-confidence answers are served directly. Medium and low confidence answers are flagged, cited, and routed toward a human librarian. The assistant is permitted to say it does not know."
     },
     {
       date: "2026-09-18",
       kind: "Decision D-4",
       title: "The deliverable is a working proof of concept",
       body: "Agreed with the client that the semester produces functioning software with working code, not a prototype or a clickable mockup."
     },
     {
       date: "2026-09-18",
       kind: "Milestone",
       title: "Client kickoff: scope and feature set agreed",
       body: "Core features established: ZIP-based resource discovery ranked by proximity, guided access navigation, local activity information, confidence guardrails, a librarian admin panel, and responsive design."
     }
   ];
   
   /* -------------------------------------------------- journal of meetings
      Each entry: discussed / decided / actions. Leave an array out if empty.   */
   
   var JOURNAL = [
     {
       date: "2026-12-06",
       kind: "Milestone",
       title: "COMP 523 final project submitted",
       discussed: [
         "Final project hand-in for the course: presentation, working software demo, project retrospective and lessons learned, client handoff tutorial, and Ethics Assignment 2."
       ],
       decided: [
         "Submitted the COMP 523 final project hand-in."
       ]
     },
     {
       date: "2026-12-02",
       kind: "Milestone",
       title: "Ethics Assignment published",
       discussed: [
         "Report on the ethics of an assigned project, referencing principles of software ethics and law."
       ],
       decided: [
         "Published the Ethics Assignment report."
       ]
     },
     {
       date: "2026-11-20",
       kind: "Deliverable",
       title: "Client hand-off plan",
       discussed: [
         "How the system's documentation and code are to be transferred to the client at the end of the semester."
       ],
       decided: [
         "Finished the client hand-off plan."
       ]
     },
     {
       date: "2026-11-16",
       kind: "Milestone",
       title: "Hand-in checklist reviewed in class",
       discussed: [
         "Class session on the client videos.",
         "Final hand-in checklist reviewed with the TA during the weekly meeting."
       ]
     },
     {
       date: "2026-11-06",
       kind: "Deliverable",
       title: "Documentation plan published",
       discussed: [
         "Documentation plan ahead of the November 13 course deadline."
       ],
       decided: [
         "Published the documentation plan to the site ahead of the November 13 deadline."
       ]
     },
     {
       date: "2026-10-27",
       kind: "Deliverable",
       title: "Test plan published",
       discussed: [
         "Two parts: what we would test with unlimited time, and what we will test.",
         "Automated unit tests with Vitest and pytest, regression testing before every merge, manual system tests, and acceptance testing with the client on December 2."
       ],
       decided: [
         "Published the test plan covering Vitest and pytest unit tests, pre-merge regression checks, manual system tests, and client acceptance testing on December 2."
       ]
     },
     {
       date: "2026-10-01",
       kind: "Deliverable",
       title: "Platform selection evaluation published",
       discussed: [
         "Alternatives weighed for languages, front end, back end, database, data access, the AI layer, charting, hosting, and target environment, each with pros and cons and references, plus the four constraints placed by the client.",
         "Two open decisions dependent on conversations with the client: the model provider and the hosting provider."
       ],
       decided: [
         "Published the platform selection evaluation with model provider and hosting provider recorded as open pending client discussions."
       ]
     },
     {
       date: "2026-10-01",
       kind: "Deliverable",
       title: "Architecture diagram and system metaphor published",
       discussed: [
         "Client-server web application: a React interface in the browser, a Node.js application server, a Python AI service, and PostgreSQL.",
         "Separation of what we build from the three inherited items: the client's dataset, the library resource websites, and the language model provider.",
         "XP-style system metaphor: the reference desk, open at two in the morning."
       ],
       decided: [
         "Published the architecture diagram and system metaphor."
       ]
     },
     {
       date: "2026-09-25",
       kind: "Deliverable",
       title: "Specification and team information published",
       discussed: [
         "Requirements, four user personas, user stories, workflows, and error-handling behavior alongside team roles and contact information."
       ],
       decided: [
         "Published the specification and team information."
       ]
     },
     {
       date: "2026-09-24",
       kind: "Milestone",
       title: "Project website established",
       discussed: [
         "Initial public project site with navigation in the header and a page for each required section."
       ],
       decided: [
         "Published the public project website."
       ]
     },
     {
       date: "2026-09-24",
       kind: "Team meeting",
       title: "Team working session",
       discussed: [
         "Structure and required contents of the project website.",
         "Division of the specification document between team members.",
         "How to show confidence levels in the interface without alarming non-technical patrons."
       ],
       decided: [
         "Give each required section its own page, with all navigation in the site header.",
         "Keep the specification on the site itself as a living document rather than as an attached file."
       ],
       actions: [
         "Publish the site with the specification and team information before Friday (Web & Documentation Lead).",
         "Confirm full names, UNC email addresses, and final role assignments (all members).",
         "Email the site URL to the professor once it is live (Project Manager)."
       ]
     },
     {
       date: "2026-09-18",
       kind: "Decision D-1",
       title: "The MVP is backed by the curated dataset; live fetching is deferred",
       discussed: [
         "First iteration using the client's curated dataset of roughly 467 records versus real-time retrieval over live library websites."
       ],
       decided: [
         "The MVP is backed by the curated dataset; live fetching over live library websites is deferred to a later iteration, contingent on a cost estimate the client has offered to fund."
       ]
     },
     {
       date: "2026-09-18",
       kind: "Decision D-2",
       title: "Guided navigation is modeled on the NC DMV AI agent",
       discussed: [
         "Giving one instruction at a time and waiting for confirmation before advancing versus handing the user a link and a paragraph of text."
       ],
       decided: [
         "Guided navigation is modeled on the NC DMV AI agent."
       ]
     },
     {
       date: "2026-09-18",
       kind: "Decision D-3",
       title: "Answers are governed by confidence-based guardrails",
       discussed: [
         "Handling high-confidence answers versus medium- and low-confidence answers and uncertain queries."
       ],
       decided: [
         "High-confidence answers are served directly; medium and low confidence answers are flagged, cited, and routed toward a human librarian; the assistant is permitted to say it does not know."
       ]
     },
     {
       date: "2026-09-18",
       kind: "Decision D-4",
       title: "The deliverable is a working proof of concept",
       discussed: [
         "Semester deliverable scope: functioning software with working code versus a prototype or clickable mockup."
       ],
       decided: [
         "The deliverable is a working proof of concept."
       ]
     },
     {
       date: "2026-09-18",
       kind: "Milestone",
       title: "Client kickoff: scope and feature set agreed",
       discussed: [
         "Core feature set for the project."
       ],
       decided: [
         "Core features established: ZIP-based resource discovery ranked by proximity, guided access navigation, local activity information, confidence guardrails, a librarian admin panel, and responsive design."
       ]
     },
     {
       date: "2026-09-18",
       kind: "Client meeting",
       title: "Client kickoff with Dr. Fei Yu",
       discussed: [
         "The core problem: patrons, and often librarians themselves, do not know what digital resources their library already provides.",
         "The dataset: roughly 467 rows across all 100 NC counties, 90 library systems, and 413 outlets, with about 40 columns each. Still being finalized, with corrections in progress.",
         "Whether the first version should fetch data live or run off the curated dataset.",
         "The NC DMV AI agent as the reference model for guided, step-by-step navigation.",
         "Available resources: the client has a high-end laptop with a local LLM configured that the team may use, and is open to funding API costs given a justified estimate."
       ],
       decided: [
         "The deliverable is a functioning proof of concept with working code.",
         "The MVP is backed by the curated dataset; live fetching is a later enhancement.",
         "Required features: ZIP-based resource discovery ranked by proximity, guided navigation, local activity and event information, confidence-based guardrails, a librarian admin panel, and responsive design.",
         "Four personas will guide design: an older adult managing a chronic condition, a homeschooling parent, a rural teenager seeking mental health support, and a librarian administrator."
       ],
       actions: [
         "Submit project specifications by Friday: group-level steps, not individual task assignments.",
         "Research existing library chatbot implementations through Google Scholar, Scopus, and the ACM Digital Library. The client will send relevant scholarly articles.",
         "Draft the four user personas.",
         "Prepare an API cost estimate with justification for the client.",
         "Resolve the coach meeting scheduling conflict by emailing the instructor or exploring section 2 availability (Aditya).",
         "Receive and review the dataset once the client shares the OneDrive link."
       ]
     }
   ];
   
   /* ---------------------------------------------------------- related links */
   
   var LINKS = [
     {
       group: "North Carolina libraries",
       items: [
         { label: "NC LIVE",                          url: "https://www.nclive.org",           note: "The statewide consortium behind many of the digital subscriptions in our dataset." },
         { label: "State Library of North Carolina",  url: "https://statelibrary.ncdcr.gov",   note: "Directory of public library systems and statewide programs." },
         { label: "Libby",                            url: "https://libbyapp.com",             note: "E-book and audiobook lending; a frequent target of our guided walkthroughs." },
         { label: "Hoopla Digital",                   url: "https://www.hoopladigital.com",    note: "Streaming and digital lending offered by many North Carolina systems." }
       ]
     },
     {
       group: "Reference models and domain",
       items: [
         { label: "NC Division of Motor Vehicles",    url: "https://www.ncdot.gov/dmv",        note: "Its AI agent is our reference model for step-by-step guided navigation." },
         { label: "MedlinePlus",                      url: "https://medlineplus.gov",          note: "Plain-language consumer health reference, and our benchmark for readability." },
         { label: "988 Suicide & Crisis Lifeline",    url: "https://988lifeline.org",          note: "The crisis handoff defined in our error-handling rules." }
       ]
     },
     {
       group: "Research",
       items: [
         { label: "ACM Digital Library",              url: "https://dl.acm.org",               note: "Literature on chatbots in library reference services." },
         { label: "Google Scholar",                   url: "https://scholar.google.com",       note: "General scholarly search for the literature review." },
         { label: "Scopus",                           url: "https://www.scopus.com",           note: "Abstract and citation database, accessed through UNC Libraries." },
         { label: "UNC School of Information and Library Science", url: "https://sils.unc.edu", note: "Our client's home department." }
       ]
     },
     {
       group: "Technology and standards",
       items: [
         { label: "WCAG 2.1",                         url: "https://www.w3.org/TR/WCAG21/",    note: "The accessibility standard our non-functional requirements target." },
         { label: "Firecrawl",                        url: "https://www.firecrawl.dev",        note: "A candidate for live fetching in a later iteration. Deferred, see decision D-1." }
       ]
     }
   ];