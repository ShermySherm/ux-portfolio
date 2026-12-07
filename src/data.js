// ============================================================
// ALL OF YOUR CONTENT LIVES IN THIS FILE.
// Edit the text here; the components in src/components read it.
// ============================================================

export const intro = {
  name: 'Sarah Sherman',
  blurb:
    'I’m a Senior UX Designer with 7 years of experience making complex systems less frustrating to use.',
}

// ---------- GFM Sourcing case study ----------
// Image strings below show a dashed placeholder. To use a real image, put the file in
// public/images/ and replace the string with { src: 'images/file.png', alt: 'what it shows' }.
const gfmSections = [
  { id: 'overview', title: 'Overview', paras: [
    'GFM (Global Force Management) Sourcing helps the Army deploy Conventional and Special Forces. It manages requirements through three roles. Those are the Requirement Integrator (RI), the Planner, and the Organizational Integrator (OI).',
    'The old system was 15 years old and built in Silverlight, which was being retired. It had a lot of usability problems, and they slowed down work that mattered. I led the design of the new version.',
  ] },
  { id: 'role', title: 'My role', paras: [
    'I was Design Lead on a two-person UX team. My manager was the other designer. I designed the RI flow and the requirement details pages for Planners and OIs. My manager and I designed the Planner and OI inboxes together. I also designed the admin section and three reports, and I worked with my manager on parts of the GFM scorecard. I worked closely with our business analyst throughout and presented designs to stakeholders. For big decisions, my manager and I talked it through and decided together. I made the smaller calls myself.',
  ] },
  { id: 'discovery', title: 'Discovery', paras: [
    'Security rules meant we couldn’t talk to end users. So we interviewed subject matter experts (SMEs) who had used the old system for 10 or more years. We also mapped detailed user flows for each role to understand the workflows and find pain points.',
    'GFM is specialized and takes a long time to learn. Working with experienced SMEs helped us understand the domain. The flows we documented guided our design decisions for the whole project.',
  ] },
  { id: 'findings', title: 'Findings', table: { head: ['Finding', 'What we saw'], rows: [
    ['Complex workflows', 'Stacked modals and hidden menus made tasks hard to follow. The RI inbox showed data people didn’t need, which got in the way of decisions.'],
    ['Dated visual design', 'The tables were dense and hard to scan. People couldn’t find key information fast. The UI hadn’t been updated in 15 years.'],
    ['No transparency', 'When requirements moved between Planners and OIs, nobody could see who was working on what or what had been decided. Stakeholders asked for an audit trail.'],
  ] } },
  { id: 'approach', title: 'Design approach', paras: [
    'We used our internal design system and built a custom Axure component library. That let us make high-fidelity wireframes and interactive prototypes quickly. I led most of the redesign and focused on simpler workflows, clearer hierarchy, and more transparency.',
    'We went high-fidelity from the start because the team was small and the timeline was tight. The design system and the library let us move fast and stay consistent across the platform.',
    'We didn’t run usability tests. We had no access to end users, and testing wasn’t part of how the organization worked yet. Instead, we worked closely with SMEs and demoed designs often.',
  ] },
  { id: 'decisions', title: 'Design decisions', table: { head: ['Decision', 'What changed', 'Why'], rows: [
    ['Fewer steps to a decision', 'I replaced stacked modals with single-page workflows in the RI flow and the details pages. My manager and I cut the Planner and OI inboxes down to the data each role needs to decide.', 'Less to take in at once, so decisions were easier.'],
    ['Easier to scan', 'We broke up dense tables with icons, status indicators, and white space. We borrowed patterns from PowerPoint and Excel.', 'The Army already uses both every day, so the patterns felt familiar.'],
    ['Audit trail', 'We added a history for each requirement showing who touched it, when, and what they did.', 'It became key for accountability and for handoffs between roles.'],
    ['Excel export', 'We kept Excel export throughout.', 'The client required it, and Excel is built into how the Army works.'],
    ['Accessible by design', 'I made sure the designs met Section 508 and WCAG.', 'These systems have to be accessible to everyone who uses them.'],
  ] } },
  { id: 'details', title: 'Requirement details', subs: [
    { id: 'details-before', title: 'Before', paras: [
      'Details opened in a modal. Users had to scroll or switch tabs to find key information. The hierarchy was weak, the layout was dark and cramped, and there was too much content for the space.',
    ], images: [
      { src: 'images/gfm-details-before.png', alt: 'The old requirement details in a modal. Many small fields sit on a gray background across several tabs, with a properties list in a scrolling panel on the right.', caption: 'The old requirement details, in a modal.' },
    ] },
    { id: 'details-after', title: 'After', paras: [
      'I turned the modal into a full page so the content had room. The hierarchy is clearer and it’s easier to move through. I used a familiar pattern from the Army Synchronization Toolset (AST). A read-only reference section sits at the top and an actionable workspace sits below it. That makes decisions easier. A side panel holds the audit trail, billets, narratives, and notes, so everyone can see the context.',
    ], images: [
      { src: 'images/gfm-details-after.png', alt: 'The new requirement details page. A read-only summary sits at the top, a timeline and a sourcing windows and nominations section sit below it, and an Additional Information side panel on the right lists activity.', caption: 'The new requirement details page, with a read-only summary on top, the working area below, and a side panel for activity.' },
    ] },
  ] },
  { id: 'ri', title: 'RI workflow', paras: [
    'I designed the RI flow. The RI receives mission requirements, sets priorities, then assigns them to Planners and OIs. In the old system the inbox was cluttered, so this first step was harder than it needed to be.',
    'My redesign removed nested modals. It shows RIs only the data they need to prioritize and assign.',
  ], image: { src: 'images/gfm-ri-flow.jpg', alt: 'A process flow. The Requirement Integrator imports requirements from JCRM, then can view, cancel, delete, non-concur, remove or apply an HSA, apply an IRPL, and apply a group and subgroup, before releasing to the CCMD planner.', caption: 'The RI process flow, from importing requirements to releasing them to the CCMD planner.' },
  images: [
    { src: 'images/gfm-ri-empty.png', alt: 'The RI inbox before any import. An empty state says to click Import to view JCRM requirements.', caption: 'The RI inbox starts empty. The RI imports requirements to fill it.' },
    { src: 'images/gfm-ri-import.png', alt: 'The Begin JCRM Import dialog with pull type, fiscal year, nominating agency, requirement status and type options, and JCRM credentials.', caption: 'Import option one. The RI sets criteria and pulls requirements in from JCRM (Joint Capabilities Requirements Manager).' },
    { src: 'images/gfm-ri-previous-imports.png', alt: 'The Previous Imports dialog, a list of past imports with date, agency, state, type, and a link to load those requirements.', caption: 'Import option two. The RI reloads the requirements from a previous import.' },
    { src: 'images/gfm-ri-inbox.png', alt: 'The RI inbox with imported requirements. Rows show JCRM status, working status, nominating agency, fiscal year, and an Actions button.', caption: 'The inbox after an import. Filters and sortable columns help the RI narrow a large set.' },
    { src: 'images/gfm-ri-multiselect.png', alt: 'The RI inbox with multi-select on. Two rows are checked and an Actions menu shows a count of 2.', caption: 'Multi-select lets the RI act on several requirements at once.' },
    { src: 'images/gfm-ri-details.png', alt: 'The requirement details page for an RI. A summary of the requirement sits at the top, a sourcing workspace with progress for the RI, Planner, OI, and nominations sits below it, and an Additional Information panel on the right shows an activity log.', caption: 'The requirement details page for the RI, with sourcing progress and the audit trail in the side panel.' },
  ] },
  { id: 'planner-oi', title: 'Planner and OI workflow', paras: [
    'We couldn’t change any Army processes. So the work was about how people reach the information they need.',
    'There are around 2,000 requirements a year, and Planners and OIs needed a way to cut that down. Users could import requirements into their inbox, which worked as a filter over all past and current requirements. That gave them workable chunks instead of the full list.',
    'My manager and I designed the inboxes together. Each line item shows more information up front, so people can read key details before opening a requirement. Depending on the role, they have 5 to 8 actions, and they can take many of them right in the inbox. Planners pick a window of time for a requirement. OIs nominate a unit that can fulfill it. Other actions include approve, reject, cancel, non concur, and send to a Planner or OI.',
    'If someone needs more, they can expand the requirement as an accordion without leaving the inbox, and decide from there. If they need everything, they can open the full requirement details page.',
    'That gives three levels. Each one shows more, and people only go as deep as the decision needs.',
  ], image: { src: 'images/gfm-planner-oi-flow.jpg', alt: 'A process flow. The Planner loads the inbox, filters requirements, and creates sourcing windows, which go to the OI. The OI can non-concur or source through a force provider, units, or zero sourced, then submits to the Planner for review. The Planner concurs and sends it to the RI, or non-concurs and sends it back to the OI.', caption: 'The Planner and OI process flow, from loading the inbox to the Planner’s review.' },
  images: [
    { src: 'images/gfm-planner-empty.png', alt: 'The Planner inbox before any data is loaded, with an empty state that says to import data using the Inbox Options button.', caption: 'The Planner inbox starts empty. Planners load data with the Inbox Options button.' },
    { src: 'images/gfm-planner-load.png', alt: 'The Planner Load Options dialog with nominating agency, fiscal year, and COCOM fields.', caption: 'Planners filter what they load by agency, fiscal year, and COCOM.' },
    { src: 'images/gfm-planner-inbox.png', alt: 'The Planner inbox. Each requirement is one row with fiscal year, status, operation, mission, requirement group, and window counts.', caption: 'Level 1. Each line item shows key details before anyone opens the requirement. The OI inbox looks the same, with OI in the title.' },
    { src: 'images/gfm-planner-options.png', alt: 'The Planner Options menu open on an expanded requirement, with View Requirement Details, Create New Sourcing Window, Non-Concur to FTN, and Cancel JCRM Requirement.', caption: 'Planner options sit in the inbox. Level 3 is one click away from here.' },
    { src: 'images/gfm-planner-accordion.png', alt: 'An expanded requirement in the Planner inbox. Sourcing windows are listed, and one window is open to show its nominations and billets sourced.', caption: 'Level 2. The accordion shows sourcing windows and nominations without leaving the inbox.' },
    { src: 'images/gfm-planner-edit-window.png', alt: 'The Edit Sourcing Window dialog with dates, duration, current nominations, and notes.', caption: 'Editing a sourcing window, with its current nominations, in one dialog.' },
    { src: 'images/gfm-planner-tac2.png', alt: 'The Create TAC2 Based on Current Window dialog.', caption: 'Creating a TAC2 from an existing sourcing window.' },
    { src: 'images/gfm-planner-approve-reject.png', alt: 'The Approve or Reject Requested Sourcing dialog with a notes field.', caption: 'Approving or rejecting a requested sourcing window, from the inbox.' },
    { src: 'images/gfm-planner-concur.png', alt: 'The Concur Sourcing Window Nomination dialog with unit info, sourcing window info, and notes.', caption: 'Concurring with a nomination, with the unit and window details in view.' },
  ] },
  { id: 'nominations', title: 'OI nominations workspace', paras: [
    'From the OI inbox, an OI opens a nominations workspace for a requirement. Their job is to find units that can fill it, nominate them, and send the nominations back to the Planner. The Planner then concurs or non concurs. I designed this workspace.',
    'In the old system, a lot of the information was in the wrong place and hard to reach. OIs went outside the application to Excel to keep track of their data, so they switched between tools often. I reorganized the page so the units, nominations, and billets sit in one workspace.',
    'Requirements come from JCRM, and JCRM can change them at any time. If a requirement changes while an OI is working on it, they need to know. The side panel shows billets status the whole time, with alerts when billets are added or removed.',
    'The side panel also holds the audit trail. One of the biggest problems before was not knowing who had worked on a requirement or where it was in the process.',
  ], images: [
    { src: 'images/gfm-oi-nominate-empty.png', alt: 'The OI nominations workspace with a unit calendar preview, an empty Units List, and an Additional Information side panel showing billets sourcing status.', caption: 'The nominations workspace before any units are loaded. The side panel shows billets status the whole time.' },
    { src: 'images/gfm-oi-loaded-units.png', alt: 'The Units List with loaded units in a table, and billets with JCRM update alerts in the side panel.', caption: 'Loaded units, with the billets and any JCRM updates in the side panel.' },
    { src: 'images/gfm-oi-unit-nomination.png', alt: 'The Unit Nomination dialog with nomination details, unit information, sourcing details, and exceptions and caveats.', caption: 'Nominating a unit, with the requirement and unit details in one dialog.' },
    { src: 'images/gfm-oi-nominations.png', alt: 'The Nominations tab listing four pending nominations of different types, including UIC sourced, zero sourced, force provider, and non-concur.', caption: 'The Nominations tab. The OI can see every nomination and how many billets each covers.' },
    { src: 'images/gfm-oi-submit.png', alt: 'The Submit to Planner dialog listing current nominations and the unsourced billets that will be non-concurred, with a non-concur reason field.', caption: 'Submitting to the Planner. Any unsourced billets are non-concurred, with a reason.' },
  ] },
  { id: 'also', title: 'Also on this project', paras: [
    'I designed three reports for GFM, including the Projected Unit Availability Report (PUAR) and the Army Service Requirements (ASR) report. All three work the same way. Users filter the data when they import it, filter it more on the page, and then export the results to Excel or PowerPoint. The client required both exports. The reports share one layout, with search criteria on the left and results on the right.',
    'The admin section lets GFM staff change options themselves, like the color tied to a requirement state such as In progress or Deleted. Before, they had to ask the team to change these.',
    'I worked on the GFM scorecard with my manager. It’s a presentation view that leaders used in internal reviews to look at how they did on requirements over the fiscal year.',
  ], images: [
    { src: 'images/gfm-puar-report.png', alt: 'The Projected Unit Availability Report. A search criteria panel on the left has filters for fiscal year, UIC, unit sets, branch, force element, component, and SRC. A table of units sits on the right.', caption: 'The Projected Unit Availability Report. Search criteria sit on the left and results on the right.' },
  ] },
  { id: 'outcome', title: 'Outcome', paras: [
    'GFM Sourcing launched as part of the AST Enterprise Suite, which more than 37,000 military personnel use. The contract has been extended multiple times. Stakeholders told us the new version was a big improvement over the old one. We also moved from Silverlight to Angular before the deadline, so critical operations weren’t interrupted.',
  ] },
  { id: 'reflections', title: 'Reflections', paras: [
    'I couldn’t reach users, so SMEs gave us deep domain knowledge. They don’t replace watching real users, though. What stakeholders say they need isn’t always what users need in practice.',
    'Talk often in complex domains. Regular check-ins with stakeholders, developers, and our business analyst kept us aligned. Raising blockers early kept small misunderstandings from getting expensive.',
  ] },
]

// ---------- ECOP 2.0 case study ----------
const ecopSections = [
  { id: 'overview', title: 'Overview', paras: [
    'ECOP (Equipment Common Operating Picture), originally the Materiel Demand Module (MDM), is a web-based system that lets military units request and source specialized equipment for deployments. It had failed to launch several times over seven years. We were brought in to redesign it as it moved from Silverlight to the Army Synchronization Toolset (AST) platform.',
    'The artifacts and screens below say MDM, because the team renamed the system ECOP 2.0 about three quarters of the way through the project.',
  ] },
  { id: 'role', title: 'My role', paras: [
    'Our UX researcher led the discovery plan and presented it to stakeholders. I shadowed her and helped plan the workshop sessions. I also helped build research artifacts, including personas, proto-personas, process flows, and a service blueprint. Halfway through the project, I moved to leading visual design. I designed the admin section and the G3 decision modal. I worked with the other designer on the page where units create a request, mainly the bottom half, which includes the LIN (line item number) list.',
  ] },
  { id: 'challenge', title: 'The challenge', paras: [
    'Units were managing equipment requests with Excel spreadsheets and email. There was no tracking, no view of past requirements, and no standard approval process.',
    'Users across the approval chain used different tools and formats, online and offline, to record decisions. That made it hard for the person making the final call to compare requests across the Army. Nothing was tracked properly, because people worked in anything but the legacy application. One Army major told our subject matter expert (SME) and business analyst (BA), “We do everything in Excel, PowerPoint, Word, and Outlook. It’s difficult to tell if any progress is being made without making a lot of phone calls.”',
    'We had mockups from an attempt two years earlier. But we decided to step back and understand the problem before designing again. That came with real constraints.',
  ], bullets: [
    'We couldn’t reach end users because of Army security and contract budget limits.',
    'Stakeholders wanted us to move fast.',
    'Our company had never done formal UX research.',
    'We risked designing the wrong solution again.',
  ], after: [
    'It was a chance to make UX research part of the process.',
  ] },
  { id: 'discovery', title: 'Discovery', subs: [
    { id: 'making-the-case', title: 'Making the case', paras: [
      'Instead of going back to the old designs, our UX researcher wrote a proposal for a discovery workshop and presented it to stakeholders. It laid out the research methods and how they’d help the project. Our BAs and SMEs agreed to take part.',
      'We had built goodwill with the Army on earlier projects, and they trusted our methods. That made it a good time to ask for proper discovery time. On past AST projects, user feedback came too late to act on. We wanted to be sure we were designing the right thing before development started.',
      'Our first stakeholder interviews showed that',
    ], bullets: [
      'users were working around the software to solve problems',
      'the request and approval process was inconsistent',
      'people wanted standardization and visibility',
      'the system had to connect to other Army management applications',
    ] },
    { id: 'workshop', title: 'Discovery workshop', paras: [
      'I helped plan a three-session workshop, six hours in total, with our SMEs, business analysts, and UX team. We used five activities to align everyone and find what we didn’t know.',
    ], table: { head: ['Activity', 'Why we did it'], rows: [
      ['Root cause analysis (5 Whys)', 'To find the real causes of the earlier failures, not just surface requests.'],
      ['Problem framing (5 Ws and How)', 'To agree on one problem statement and the scope.'],
      ['Proto-personas', 'Everyone drew user profiles from what they knew. Then we sorted assumptions from facts. It showed how little we knew about users, which is why we couldn’t start designing yet.'],
      ['Knowledge board', 'We sorted insights into questions, assumptions, and facts, and kept it updated through discovery.'],
      ['Prioritization matrix', 'To balance business needs and user needs when choosing what to research.'],
    ] }, after: [
      'We left with a clear discovery goal and research objectives. Everyone agreed on what we knew and what we still needed to learn.',
    ] },
    { id: 'access', title: 'Working around access limits', paras: [
      'We still couldn’t reach end users. There was no budget for UX travel, and the Army was protective of its people. So we wrote a detailed interview guide for our BAs and SMEs, who worked alongside users. They ran interviews for us and brought the findings back.',
      'Our BA interviewed one soldier who requests equipment. One interview isn’t much, but it gave us key points to check against. For the users we couldn’t reach, we wrote proto-personas that recorded our assumptions and showed what to research later.',
    ] },
  ] },
  { id: 'findings', title: 'Findings', table: { head: ['Finding', 'What we learned'], rows: [
    ['Experienced users', 'Most users have 10 or more years in their role and work fast.'],
    ['Many people touch each request', 'Requests pass through several people across several stages, so communication has to be clear.'],
    ['Status matters', 'People handle many requests at once and prioritize by status.'],
  ] } },
  { id: 'flows', title: 'User flow and process map', paras: [
    'With our BAs and SMEs, we used the interviews and the workshop to build user flows and a high-level process map. We referred to them all through design.',
    'The process map showed a black box. During the G3 approval phase, requests go offline, then come back into the system to finish approval. The G3 decision modal brings that step into one place.',
  ], images: [
    { src: 'images/ecop-process-flow.png', alt: 'The high-level process flow. Columns run from the home page through draft, staffing from division to ARFOR, ASCC approval and letter of endorsement, G3 approval, G3 approved and in sourcing, and completed. Rows show LINs moving through each stage.', caption: 'The high-level process map. The G3 approval stage is the black box we found.' },
    { src: 'images/ecop-user-flow.png', alt: 'A user flow from the MDM landing page to the ONS and ESD landing page, where a user searches for an existing ONS or creates one, and on to the ONS and ESD details page and its sections.', caption: 'The user flow from the landing page to the ONS and ESD details page.' },
  ] },
  { id: 'design', title: 'Design', paras: [
    'Our SMEs and BAs validated the process maps and proto-personas with Army stakeholders. Then we started designing. I moved from helping with research to leading visual design halfway through. I focused on the admin section, the G3 decision modal for approval workflows, and the page where units create a request, which I worked on with the other designer.',
    'We showed designs in weekly stakeholder meetings, collected feedback, and iterated with the Army’s input.',
    'ECOP is part of the AST Enterprise Suite, so we used the existing design system (Angular Material and Kendo). Our Axure component library let us build high-fidelity prototypes fast and stay consistent across the platform.',
  ], subs: [
    { id: 'create-request', title: 'Creating a request', paras: [
      'A unit requests equipment on the page for creating an Operational Needs Statement (ONS) or an Equipment Sourcing Document (ESD). The page covers a lot, so I worked on it with the other designer. I mainly designed the bottom half, which has the LIN list, the Bottom Line Up Front (BLUF) and Risks section, and the points of contact.',
      'Before, units made these requests in Outlook and in conversations. The page keeps the request in the application, so the information is there to use on later missions.',
      'Each LIN has a summary view that shows every approval level as a card. A user can see who has decided and which level is next. The cards were first longer, with full words stacked vertically. The client felt they took up too much space, so I condensed them. The G3 decision modal opens from this page.',
    ], images: [
      { src: 'images/ecop-search.png', alt: 'The LIN request search page. Search criteria on the left include request type, request name, requesting UIC, ASCC, request status, and dates. The results area is empty.', caption: 'Searching for requests. The criteria sit on the left. I designed this page with my manager and the UX team.' },
      { src: 'images/ecop-results.png', alt: 'LIN request search results in a table, with request type, number, status, staffing level, and days at level, and an Export button.', caption: 'Search results, with status, staffing level, and days at that level. I designed this page with my manager and the UX team.' },
      { src: 'images/ecop-summary.png', alt: 'The summary view of a LIN. Each approval level is a card, from division through the G3, with the G3 card active.', caption: 'A LIN summary view. Each approval level is a card, from division up to the G3.' },
      { src: 'images/ecop-two-lins.png', alt: 'Two LINs in the LIN list at different stages. The first is waiting on the G3 and the second is waiting on ARFOR.', caption: 'Two LINs at different stages. The first is waiting on the G3, and the second is waiting on ARFOR.' },
    ] },
    { id: 'g3-modal', title: 'G3 decision modal', paras: [
      'The G3 gatekeeper makes the final decision on a request. The goal for the modal was to let the G3 see what each person earlier in the chain had decided, and to make the decision in one place.',
      'Before, the G3 worked across Excel, Outlook, and other outside tools. The modal pulls all of that into one view. The G3 can decide on a single LIN or on several at once. They can read comments from the branch chief and earlier decision makers and use them to inform the decision. They can attach files, send notifications, and choose an action like Submit, Return, or Veto without leaving the modal.',
      'The Army asked for a modal. I also designed a full-page version so they could see the benefits. They chose the modal, so that’s what we built.',
    ], images: [
      { src: 'images/ecop-g3-modal.png', alt: 'The G3 decisions modal. A table of LINs with checkboxes for selecting several at once sits above decision fields, branch chief comments, earlier comments, and a field to add comments.', caption: 'The G3 decision modal. The G3 works through several LINs at once and reads earlier comments before deciding.' },
    ] },
    { id: 'ecop-admin', title: 'Admin section', paras: [
      'The admin section lets administrators manage system messages, points of contact, and the lists the system uses, like the G3 distribution list.',
    ] },
  ] },
  { id: 'outcome', title: 'Outcome', paras: [
    'ECOP 2.0 launched in 2024 Q2 as part of the AST Enterprise Suite, which more than 37,000 military personnel use. Equipment requests that used to live in Excel and email are now standardized, with tracking, visibility, and history that didn’t exist before.',
    'It was also the first formal discovery workshop at BigBear.ai.',
  ] },
  { id: 'reflections', title: 'Reflections', paras: [
    'Research sometimes has to prove its value before it can happen. I watched our UX researcher make the case for discovery. The proposal mattered as much as the research. Trust from earlier projects gave us the credibility to push.',
    'I learned to write down assumptions, not just facts. The proto-persona exercise worked because it showed what we didn’t know. Being clear about assumptions gave us a roadmap for later research and kept us from false confidence.',
    'The proto-personas used well-known characters as placeholders. I told the team to use neutral ones instead, because familiar faces and stories can add bias. I would set that rule at the start next time.',
    'I kept going back to the personas, process maps, and knowledge board while designing. They shaped daily decisions long after the workshop.',
  ] },
]

// ---------- LEAF case study ----------
const leafSections = [
  { id: 'overview', title: 'Overview', paras: [
    'LEAF (Light Electronic Action Framework) is the Department of Veterans Affairs (VA) platform built to replace paper processes. It had to be flexible, so any VA facility could set up its own version of any process without custom development or technical skills.',
  ] },
  { id: 'role', title: 'My role', paras: [
    'I joined after the previous designer finished the initial research on the request submission form. I redesigned the visual design, the review page, and the confirmation page, with responsive layouts for desktop, tablet, and mobile. Then I ran usability tests on the changes. I worked closely with the client throughout.',
  ] },
  { id: 'discovery', title: 'Discovery', paras: [
    'The previous designer had already researched the submit form. With three weeks, I built on that research instead of starting discovery over. It became the foundation for my redesign.',
    'The earlier design fixed the usability problems the research found. But stakeholders felt the visual execution wasn’t polished or current.',
  ], subs: [
    { id: 'earlier-findings', title: 'Findings from the earlier research', table: { head: ['Finding', 'What it found'], rows: [
      ['Unclear button labels', 'Users were confused by unclear wording on buttons throughout the submission flow.'],
      ['Disjointed review transition', 'The jump from the form to the review and submit page felt visually disconnected. It broke people’s sense of continuity.'],
      ['Unclear submission confirmation', 'The confirmation page looked almost the same as the review page. People could be unsure their request had gone through, and next steps were unclear.'],
    ] } },
  ] },
  { id: 'visual', title: 'Visual design', paras: [
    'I focused on visual hierarchy, color, and icons. I replaced dated, overly detailed icons with Material Icons, tightened spacing and layout, and used color more intentionally and in a more organized way. The earlier research hadn’t covered this. It answered stakeholder feedback that the old version didn’t feel polished or current.',
  ], image: { src: 'images/leaf-form-before.png', alt: 'The original form page. A list of steps sits at the top left, a progress bar and Next Question buttons sit above and below the questions, and a Tools panel on the right has Show single page and Cancel Request.', caption: 'Before. The original form page, with a step list, Next Question buttons, and a tools panel.' },
  images: [
    { src: 'images/leaf-form.png', alt: 'The LEAF request form. A section list on the left shows progress and each section status. The main area shows step 1 of 5 with required and optional questions and a Next button.', caption: 'The main form. A section list on the left shows progress, and each section opens as a step.' },
    { src: 'images/leaf-form-required.png', alt: 'The same form with required fields missing. The first section in the list shows a red alert and the words Required Fields Incomplete, and the required questions carry a red Required tag.', caption: 'The same form with required fields missing. The section list and the fields both flag it.' },
    { src: 'images/leaf-review.png', alt: 'The review page. Each section is a summary of questions and responses with an Edit button, and a Submit button sits at the top.', caption: 'The review page. Each section is a summary with an Edit action, and Submit sits at the top.' },
    { src: 'images/leaf-review-edit.png', alt: 'An Edit Section dialog open over the review page, with the section questions and a Save Changes and Close button.', caption: 'Edit opens the section in a modal, so people can fix an answer without leaving the review page.' },
    { src: 'images/leaf-confirmation.png', alt: 'The confirmation page. A check mark and the words Request Submitted, a line saying the request is pending a workflow step, and buttons to view the request, start another, or go back home.', caption: 'The confirmation page. It says the request is submitted and what step it is pending, with View Your Request, Start Another, and Back to Home.' },
  ] },
  { id: 'review', title: 'Review and submit page', subs: [
    { id: 'review-before', title: 'Before', paras: [
      'The original review page was a dense, spreadsheet-like table carried over from the legacy system. Rows were cramped across many columns. A sidebar full of unrelated tools (Administrative Tools, Security Permissions, Internal Use) competed with a page meant for reviewing and submitting a request. It looked nothing like the form pages before it, which was the source of the jarring shift the research found.',
    ], image: { src: 'images/leaf-review-before.png', alt: 'The original review page. A red banner at the top says to review the request before submitting and holds a Submit Request button. A dense table of questions and answers sits next to a right-hand sidebar of tools, internal use, administrative tools, and security permissions.', caption: 'The original review page, with a dense table and a sidebar full of tools.' } },
    { id: 'review-after', title: 'After', paras: [
      'I rebuilt it as a single-column, step-by-step summary that matches the structure and look of the form. It’s organized by section, with clear labels, a completion status for each section, and an Edit action that jumps straight back into any section. That removed the visual break between the form and the review. It also removed the admin tools that had nothing to do with the task.',
    ] },
  ] },
  { id: 'confirmation', title: 'Confirmation page', subs: [
    { id: 'confirmation-before', title: 'Before', paras: [
      'The original confirmation only said the request was pending review. It gave no next steps.',
    ], image: { src: 'images/leaf-confirmation-before.png', alt: 'The original confirmation page. A yellow banner at the top says the request is pending a review team. Below it is the same read-only request view and the same sidebar of tools.', caption: 'The original confirmation page. It reuses the read-only view and only says the request is pending.' } },
    { id: 'confirmation-after', title: 'After', paras: [
      'The new page tells users what stage the request is in, how long that review step usually takes, and what they can do next. They can view the request, start another, or go home. A dead end became a useful checkpoint.',
    ] },
  ] },
  { id: 'responsive', title: 'Responsive layouts', paras: [
    'I designed the form for desktop, tablet, and mobile. It serves both internal and external VA users.',
    'On tablet, the layout and the cards stay the same as on desktop, with less grey space behind them. Mobile does the same, and the section list moves into a menu.',
  ], images: [
    { src: 'images/leaf-mobile-review.png', alt: 'Two mobile screens side by side. On the left, the review page with section cards, an Edit button on each, and Submit Request buttons. On the right, the same page with the Edit Section modal open.', caption: 'The mobile review page and its edit modal. The cards match the desktop version, with less grey space around them.' },
    { src: 'images/leaf-mobile-form.png', alt: 'Two mobile screens side by side. On the left, step 4 of 5 of the form with required and optional questions and Back and Next buttons. On the right, the section list open in a menu with progress and the status of each section.', caption: 'The mobile form and its menu. The section list and progress sit in a menu, so the form uses the full screen.' },
    { src: 'images/leaf-mobile-confirmation.png', alt: 'Two mobile screens side by side. On the left, the Request Submitted confirmation with the pending step, average review time, and buttons to view the request, start another, or go home. On the right, the menu showing all five sections complete.', caption: 'The mobile confirmation page, with every section marked complete in the menu.' },
  ] },
  { id: 'testing', title: 'Usability testing', paras: [
    'The earlier research found three problems in the submission flow. I redesigned the layout, components, and labels, then tested whether the changes worked.',
    'I ran moderated, one-on-one sessions with 4 participants, 15 to 25 minutes each. They were LEAF users at the admin level, not end users. They thought aloud while doing six tasks. The tasks were handling required fields, canceling, going back, reviewing their answers, editing from the review page, and submitting.',
  ], subs: [
    { id: 'testing-findings', title: 'What testing showed', table: { head: ['Finding', 'What we saw', 'What changed'], rows: [
      ['Required fields blocked navigation', 'All four participants didn’t realize they had to finish every required field in a section before moving on. One called the form “stuck” and worried their facility wouldn’t know what to do.', 'We added a page-level alert that lists the missing fields.'],
      ['Save was hidden', 'Save only appeared once every required field was filled, so people didn’t know it existed until the review section.', 'I argued for a persistent Save button. We decided to remove it for now and add it later.'],
      ['Sections with no required fields never said Complete', 'They never got the green check, even when everything else was done.', 'We added an Optional status for these sections.'],
    ] } },
  ] },
  { id: 'outcome', title: 'Outcome', paras: [
    'All four participants finished every task without help from me. They called the experience clear and easy to follow, and they liked the new visual design.',
    'The client had been unhappy with the visual execution of the form. They were very happy with the redesign.',
  ] },
  { id: 'reflections', title: 'Reflections', paras: [
    'Building on someone else’s research saved time, but I still had to look for what it missed. Here, that was the visual design.',
    'Testing found problems the first round hadn’t. Four sessions turned up three more issues.',
    'Not every recommendation ships. I argued for a persistent Save button, and the team chose to add it later.',
  ] },
]

// ---------- Engaged Learning Project case study ----------
const ielSections = [
  { id: 'overview', title: 'Overview', paras: [
    'The Engaged Learning Project is a university program that supports faculty fellowships, grants, student events, and experiential learning across campus. It serves hundreds of faculty and students. It had no single system to track engagement, measure outcomes, or report impact. Its funding depended on showing that impact during a period of education budget cuts.',
  ] },
  { id: 'role', title: 'My role', paras: [
    'This was a freelance project. I was one of three researchers on the team. We all worked on every artifact, from the interviews to the journey maps. We all wanted more research experience, so we split the work evenly. No one owned an artifact alone.',
  ] },
  { id: 'challenge', title: 'The challenge', paras: [
    'Data lived across Excel, Qualtrics, Tableau, Teams, Microsoft Forms, and Word documents. That made basic questions nearly impossible to answer, like “Which faculty received grants?” or “Which programs work best?” Without proof of impact, the program risked losing essential funding.',
  ] },
  { id: 'approach', title: 'Research approach', paras: [
    'We needed to understand the existing workflows before proposing solutions. We wanted to learn how people collected data, where it hurt, and what they had to report. We let patterns come from the data, not from solutions we already had in mind.',
  ], bullets: [
    'We interviewed 5 faculty and staff, 2 in person and 3 remote.',
    'We coded the transcripts inductively to stay open to unexpected themes.',
    'We built an affinity map of 200+ data points grouped into 50+ themes.',
    'We turned the themes into 11 key insights with How Might We questions.',
    'We built journey maps for faculty, staff, and students.',
  ], after: [
    'Everyone had different processes and tools. Important data existed but wasn’t accessible or usable. Faculty and staff said reporting impact was urgent and not optional, because of pressure from state government.',
  ], images: [
    { src: 'images/iel-contextual-inquiry.png', alt: 'A Miro board for a contextual inquiry. A row of session screenshots sits across the top, with more screenshots and sticky notes below. Faces and names are covered.', caption: 'The board for one contextual inquiry. Screens from the session sit next to our notes. Faces and names are covered.' },
    { src: 'images/iel-highlights.png', alt: 'A transcript from a contextual inquiry with highlighted passages. Color-coded tags such as use case, pain points, existing processes, and reports sit beside each highlight, with a short note on each. Names are blacked out.', caption: 'A coded transcript from one contextual inquiry. Highlights and tags made the data easier to sort later. Names are removed.' },
  ] },
  { id: 'insights', title: 'Key insights', table: { head: ['Insight', 'What we found'], rows: [
    ['Fragmented systems cause problems everywhere', 'Faculty juggle multiple platforms. Staff compile data by hand across 7 or more tools. Students struggle to find experiential learning opportunities, based on earlier research by one of our researchers.'],
    ['Data exists but isn’t usable', 'Past information sits in scattered spreadsheets, so it’s hard to search, analyze, or learn from.'],
    ['No feedback loop', 'None of the journeys included assessment or improvement. That kept the program disorganized and kept it from growing.'],
    ['Manual workarounds don’t scale', 'Color-coded spreadsheets and email searches break down as the program grows. They can’t produce the reporting that funding decisions need.'],
  ] }, images: [
    { src: 'images/iel-affinity-map.png', alt: 'A large affinity map of color-coded sticky notes grouped under themes such as Data Management, Faculty, Students, Programs, Reports, and Challenges.', caption: 'The affinity map. We grouped notes from all the interviews into themes.' },
    { src: 'images/iel-insight-card.png', alt: 'An insight card titled Historical Reference for Future Planning, with an insight headline, context, and supporting quotes from a participant.', caption: 'An insight card. Each one has a headline, context, and supporting quotes. Participant names are removed.' },
    { src: 'images/iel-insight-admin.png', alt: 'An insight card titled Inter-department Admin System. The headline says a lack of a unified and centralized information system hurts operational efficiency.', caption: 'Inter-department admin system. Staff had no shared calendar or central database.' },
    { src: 'images/iel-insight-interactions.png', alt: 'An insight card titled Student-Faculty Department Interactions. The headline says program performance indicators are hard to manage without a way to organize them.', caption: 'Student-faculty department interactions. Nobody could tell which faculty got which grants.' },
    { src: 'images/iel-insight-metrics.png', alt: 'An insight card titled Diverse Program and Academic Metrics. The headline says it is hard to see individual program impact because data collection and storage are not standardized.', caption: 'Diverse program and academic metrics. Programs collected data in different ways, so impact was hard to compare.' },
  ] },
  { id: 'journeys', title: 'Journey maps', paras: [
    'We built journey maps for faculty, staff, and students. The faculty and staff maps came from direct research. The student map was a hypothesis, since we couldn’t reach students during this project. It drew on earlier work one of our researchers had done with students.',
  ], images: [
    { src: 'images/iel-journey-faculty.png', alt: 'The faculty journey map. It has a scenario and expectations at the top, then seven stages from onboarding to grant reporting. Each stage lists steps, touch points, experience, pain points, and opportunities.', caption: 'The faculty journey map. The staff and student maps are not shown here.' },
  ] },
  { id: 'recommendations', title: 'Recommendations', table: { head: ['Recommendation', 'What it would do'], rows: [
    ['Unified data repository', 'A central database with standard data entry and clear ownership, so there’s one source of truth.'],
    ['Visual dashboard and reporting', 'Let staff build impact reports quickly for different audiences, like university leadership, state government, and prospective participants.'],
    ['Student-facing discovery portal', 'Make it easy for students to find experiential learning opportunities and support.'],
    ['Flexible tagging and metadata', 'Track the links between faculty, students, and programs, and adapt as courses and staffing change.'],
    ['Historical data archive', 'A searchable record of past programs, participants, and outcomes for planning.'],
    ['Adaptable reporting templates', 'Pre-built templates that can be customized quickly as reporting requirements change.'],
  ] } },
  { id: 'outcome', title: 'Outcome', paras: [
    'We delivered a research report with our findings and recommendations to the client. The client then lost funding, and the project ended before the tracking framework moved into design.',
    'The recommendations were meant to cut the time spent compiling data, improve confidence in data accuracy, and make it easier to show impact.',
  ] },
  { id: 'reflections', title: 'Reflections', paras: [
    'The biggest problems weren’t technical. Missing processes and unclear ownership caused more trouble than any tool, and a new system wouldn’t have fixed that on its own.',
    'Funding pressure shaped the whole project. Understanding what people needed wasn’t enough on its own.',
    'The student journey map is a hypothesis, built on earlier research by one of our researchers. With more time, I’d talk to students directly to test it and find needs we missed.',
  ] },
]

// ---------- Projects (one entry = one row in the table + one case study page) ----------
// "id" becomes the URL (#gfm). Keep it short, lowercase, no spaces.
// Add "sections" to a project to give it its own case study content (see below).
export const projects = [
  { id: 'leaf', title: 'LEAF', hook: 'Application for digitizing paper processes', users: 'VA staff', role: 'UX Design', team: 'Me as the UX designer, 3 developers, QA, a business analyst', time: '3 weeks', tools: 'Mural, Penpot', status: 'Built, awaiting release', outcome: 'First visual redesign in years. All 4 test users finished every task. Built, awaiting release', credits: null, sections: leafSections },
  { id: 'gfm', title: 'GFM Sourcing', hook: 'Army tool for matching units to deployment requirements', users: 'Planners at Army Forces Command', role: 'UX Design (Lead)', team: '2 UX designers, a business analyst, a project manager, developers, SMEs', time: '1+ year, ongoing', tools: 'Axure, Miro, pen and paper', status: 'Shipped', outcome: 'Shipped, replacing a 15-year-old system', credits: null, sections: gfmSections },
  { id: 'ecop', title: 'ECOP 2.0', hook: 'Army system for requesting equipment for deployments', users: 'Army units and approvers', role: 'UX Design, UX Research', team: 'A UX lead, 2 UX designers, a UX researcher, a project manager, business analysts, SMEs, developers', time: '1 year', tools: 'Miro, Axure', status: 'Shipped', outcome: 'Launched after seven years of failed attempts', credits: null, sections: ecopSections },
  { id: 'elp', title: 'Engaged Learning Project', hook: 'Research for a university data tracking system', users: 'Faculty, staff, students', role: 'UX Research', team: '3 researchers, including me', time: '1 month', tools: 'Condens, Miro, Zoom', methods: 'User interviews, contextual inquiry, inductive coding, affinity mapping, theming, insight synthesis', status: 'Research delivered, project ended', outcome: 'Research report and recommendations delivered', credits: null, sections: ielSections },
]

// ---------- Default case study template ----------
// Every project uses this unless it has its own "sections" array.
// A section can have any of: bullets (list), table, subs (sub-sections), text (paragraph), images.
//
// To show a real image, put the file in public/images/ and use:
//   { src: 'images/your-image.png', alt: 'Describe the image for screen readers' }
// Leave "image" as a string to show a dashed placeholder box instead.
export const sections = [
  { id: 'overview', title: 'Overview', bullets: ['One-sentence summary: the problem, what you did, and the result.', 'Your specific contribution.'] },
  { id: 'background', title: 'Background', bullets: ['What problem were you solving, and for whom?', 'How do people solve it today?', 'What’s missing in those solutions?'] },
  { id: 'goals', title: 'Goals and requirements', table: { head: ['Goal', 'Success metric'], rows: [['Example goal', 'Example metric']] } },
  { id: 'research', title: 'Research', bullets: ['Methods used and number of participants.'], table: { head: ['Insight', 'Evidence', 'Design implication'], rows: [['What you learned', 'Quote or data point', 'What it changed']] } },
  { id: 'design', title: 'Design', bullets: ['Describe the expected final state.'], subs: [
    { id: 'ideation', title: 'Ideation', text: 'Sketches, flows, and options explored.', image: 'Add sketches or flow diagram' },
    { id: 'wireframes', title: 'Wireframes', text: 'Low and mid-fidelity screens, with notes.', image: 'Add wireframes' },
    { id: 'testing', title: 'Testing and iteration', text: 'What you tested, what broke, what you fixed.', image: 'Add final designs or prototype' },
  ] },
  { id: 'decisions', title: 'Key decisions', table: { head: ['Decision', 'Options considered', 'Why I chose this'], rows: [['Example decision', 'Option A, Option B', 'Rationale and trade-offs']] } },
  { id: 'outcome', title: 'Outcome', bullets: ['Results with numbers where you have them.', 'Feedback from users or stakeholders.'] },
  { id: 'reflections', title: 'Reflections', bullets: ['What went well?', 'What would you do differently?'] },
]

// ---------- About page ----------
export const about = {
  details: [
    ['Name', 'Sarah Sherman'],
    ['Role', 'UX Designer'],
    ['Location', 'Detroit, MI'],
  ],
  // Email is set in src/components/CopyEmail.jsx (kept out of the page text on purpose).
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shermanesarah/' },
    { label: 'GitHub', href: 'https://github.com/ShermySherm' },
  ],
  groups: [
    { title: 'How I help', open: true, items: ['Modernization', 'Design systems', 'Accessible/Section 508 design', 'Research and data analysis', 'Usability and user tests', 'Wireframes and prototypes', 'UX evaluation', 'Workshop facilitation'] },
    { title: 'Industries I’ve worked in', items: ['Defense', 'Veterans services', 'Manufacturing', 'Finance and fintech', 'Insurance'] },
    { title: 'Projects I’ve been part of', items: ['Legacy system modernization', 'Enterprise applications', 'Paper-to-digital process automation', 'Driver check-in systems for manufacturing facilities', 'Core banking systems', 'Production support and issue triage', 'Insurance database systems'] },
  ],
  skills: [
    ['Research', 'User interviews, contextual inquiry, usability testing, heuristic analysis, journey mapping, personas, user scenarios, user flows, service blueprints, affinity mapping, theming, qualitative data analysis'],
    ['Design', 'Design systems and libraries, wireframing, prototyping, mockups, interaction design, responsive design, data visualization, typography, UX roadmaps, design documentation, human-centered design'],
    ['Accessibility', 'Section 508, WCAG'],
    ['Tools', 'Figma, Axure, Adobe Creative Suite (Illustrator, After Effects, Adobe XD), Miro, Condens, Dovetail, Jira, Confluence, SharePoint, Microsoft Office, Teams, Claude, Lovable'],
    ['Coding', 'HTML, CSS, JavaScript, Python, C++, Ignition Designer'],
  ],
  experience: [
    { company: 'Sierra7', role: 'Human Factors Engineer', years: 'Feb 2026 to present', impact: 'Redesigned the request submission workflow for LEAF, ran usability tests, and designed responsive layouts for internal and external VA users.' },
    { company: 'LM Manufacturing', role: 'Product Designer, contract', years: 'Jun 2025 to Jan 2026', impact: 'Designed an asset management interface for truck drivers and supervisors. Built a driver check-in system in Ignition Designer with SQL and Python.' },
    { company: 'BigBear.ai', role: 'UX Designer', years: 'Jan 2020 to Jun 2025', impact: 'Led the GFM Sourcing modernization, supported research on ECOP, and maintained the AST design system and component library.' },
  ],
  education: [
    'UX Master Certificate, User Research and Interaction Design, Nielsen Norman Group (UXC# 1048715)',
    'Bachelor of Arts, User Experience Design, Michigan State University',
    'Bachelor of Fine Arts, Graphic Design, Michigan State University',
  ],
  outside: 'You can usually find me at CrossFit, in the kitchen baking, or in the garden. This year I grew sweet potatoes.',
}

// ---------- Code projects ----------
export const codeProjects = [
  { id: 'calculator', title: 'JavaScript Calculator', hook: 'A working calculator that does basic arithmetic', stack: 'HTML, CSS, JavaScript', year: '2019', code: 'https://github.com/ShermySherm/js_calculator' },
  { id: 'tictactoe', title: 'React Tic Tac Toe', hook: 'Tic tac toe from the React documentation tutorial', stack: 'React', year: '2025', code: 'https://github.com/ShermySherm/react_tictactoe' },
  { id: 'bst', title: 'Set with a Binary Search Tree', hook: 'A set data structure built on a binary search tree, from a college course', stack: 'C++', year: '2019', code: 'https://github.com/ShermySherm/Set-with-BST' },
]
