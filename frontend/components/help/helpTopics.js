// File: frontend/components/help/helpTopics.js
// Purpose: The words of the Help pages: the four "get started" steps, the questions and
//          answers grouped by topic, and the side links for the instructor and public pages.
//          Answers describe what phase 1 really does.
// Screens: GEN-05 Help & Support (no design file; laid out by the team with the design system)

// The four steps of a first session, each with the page that does it
export const startSteps = [
  { number: 1, title: "Make a presentation", text: "Start blank or upload a PDF. Each page becomes a slide.", href: "/instructor/presentations/new" },
  { number: 2, title: "Add activities", text: "Write a poll, true / false or quiz, then add it as a slide.", href: "/instructor/activity-bank/new" },
  { number: 3, title: "Plan a session", text: "Pick the presentation, a time and who may join.", href: "/instructor/sessions/new" },
  { number: 4, title: "Go live", text: "Start the session, open the projector and share the code.", href: "/instructor/sessions" },
];

// Questions by topic
export const helpTopics = [
  {
    topic: "Joining as a student",
    questions: [
      { q: "Do I need an account to join?", a: "No. Open the join page, type the 6-digit code from the projector or scan the QR code, and join as a guest. You can also make a free student account." },
      { q: "I joined but I'm still waiting.", a: "The host may use a waiting room. You are let in as soon as they admit you, and the page moves on by itself." },
      { q: "Can I change my answer?", a: "No, an answer is saved once it is sent. On some true / false questions the host allows another try." },
    ],
  },
  {
    topic: "Presentations and activities",
    questions: [
      { q: "How do I add an activity to my slides?", a: "Open the presentation, press Add slide and pick Activity. Choose one from your activity bank. Activities are written in the activity bank first." },
      { q: "Why does my activity say it is not ready?", a: "An activity needs a question, text in every option and, for true / false and quizzes, a correct answer. The Ready to run card in the editor lists what is missing." },
      { q: "What is the golden question?", a: "A quiz setting that doubles the points for that question. Speed bonus adds up to half the points again for fast correct answers." },
      { q: "Can I see an activity the way students will?", a: "Yes. Press Preview in the activity editor to see the phone and the projector side by side and try a vote." },
    ],
  },
  {
    topic: "Running a session",
    questions: [
      { q: "How do students join?", a: "They open the join page, type the 6-digit code from the projector, or scan its QR code. Guests can join without an account; if the session asks for names, they type one first." },
      { q: "How do I let people in from the waiting room?", a: "On live control, the Participants panel lists waiting people first. Press Admit. Remove takes someone out, and can block them from coming back." },
      { q: "How do I show the projector?", a: "Press Open projector on live control, drag the new tab to the second screen and make it full screen. The arrow keys and a presentation clicker move the slides." },
      { q: "What do Lock and Show results do?", a: "Lock stops answers but keeps the results hidden from the room. Show results reveals them on the projector and the phones when you are ready." },
      { q: "Can I download the answers?", a: "Yes. After an activity closes, press Export on live control to get a CSV file that opens in Excel." },
    ],
  },
  {
    topic: "Account and sign in",
    questions: [
      { q: "I didn't get the password reset email.", a: "Check your spam folder and wait a few minutes. Only a few reset emails can be sent each hour, so asking again straight away may not help." },
      { q: "My new password was refused.", a: "Use at least 8 characters with a number, and pick one you have not used here before." },
      { q: "How do I change my name or password?", a: "Open your profile from the avatar in the top bar and press Edit profile. To change your password, open Settings, then Security." },
    ],
  },
  {
    topic: "Problems during class",
    questions: [
      { q: "The page says connection lost.", a: "Your work is saved. Interactly reconnects by itself when the internet is back; Retry now tries straight away." },
      { q: "A student's phone is stuck.", a: "Ask them to reload the page. They go straight back into the session with their answers kept." },
      { q: "A student can't join with the code.", a: "Check the session is started (not scheduled or ended), the code is typed fully, and that they are not logged in as an instructor." },
    ],
  },
];

// Side links on the instructor Help page
export const instructorHelpLinks = [
  { label: "Live control", href: "/instructor/live-control" },
  { label: "Account security", href: "/instructor/settings/security" },
  { label: "Terms and conditions", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "About Interactly", href: "/about" },
];

// Side links on the public Help page (for visitors who are not logged in)
export const publicHelpLinks = [
  { label: "Join a session", href: "/join" },
  { label: "Log in", href: "/login" },
  { label: "Create an instructor account", href: "/signup" },
  { label: "Terms and conditions", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "About Interactly", href: "/about" },
];

// Keyboard shortcuts for live control and the projector
export const shortcuts = [
  { keys: "→  or  Page Down  or  Space", action: "Next slide" },
  { keys: "←  or  Page Up", action: "Previous slide" },
  { keys: "F11  /  Ctrl + Cmd + F", action: "Projector full screen" },
];
