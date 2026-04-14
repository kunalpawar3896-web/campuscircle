export const CATEGORIES = [
  { id: 'notes',   label: 'Notes',    color: '#5B47E0', bg: '#EBE8FB', icon: '📝' },
  { id: 'ride',    label: 'Ride',     color: '#2D6A4F', bg: '#D8EDDF', icon: '🚗' },
  { id: 'skill',   label: 'Skill',    color: '#C77B2F', bg: '#FDF0E0', icon: '🎓' },
  { id: 'borrow',  label: 'Borrow',   color: '#1B7A85', bg: '#DDF2F4', icon: '📦' },
  { id: 'mentor',  label: 'Mentor',   color: '#C0444B', bg: '#FCEAEA', icon: '🤝' },
  { id: 'other',   label: 'Other',    color: '#6B6760', bg: '#EDE8DF', icon: '💬' },
]

export const CURRENT_USER = {
  id: 'u0', name: 'Kunal Pawar', initials: 'KP',
  branch: 'Computer Engineering', year: '3rd Year',
  college: 'VJTI Mumbai', trustScore: 4.9,
  skills: ['Python', 'UI Design', 'Algorithms'],
  helped: 11, posted: 7,
  avatarColor: '#EBE8FB', avatarText: '#3C3489',
}

export const INITIAL_REQUESTS = [
  {
    id: 'r1', title: 'CN lecture 4 notes needed urgently',
    desc: 'Missed the lecture due to medical leave. Need notes before tomorrow\'s test.',
    category: 'notes', userId: 'u1', userName: 'Aisha Mehta', userInitials: 'AM',
    avatarColor: '#D8EDDF', avatarText: '#1A4731',
    college: 'VJTI Mumbai', branch: 'IT', year: '3rd Year',
    postedAt: '2h ago', responses: 2, status: 'open',
  },
  {
    id: 'r2', title: 'Ride to Dadar station today at 6pm',
    desc: 'Heading from campus to Dadar. Happy to split fuel cost.',
    category: 'ride', userId: 'u2', userName: 'Pranav Shah', userInitials: 'PS',
    avatarColor: '#DDF2F4', avatarText: '#0D4650',
    college: 'VJTI Mumbai', branch: 'Mechanical', year: '2nd Year',
    postedAt: '3h ago', responses: 1, status: 'open',
  },
  {
    id: 'r3', title: 'Help understanding React hooks',
    desc: 'Stuck on useEffect and custom hooks. Can anyone spare an hour this week?',
    category: 'skill', userId: 'u3', userName: 'Neha Joshi', userInitials: 'NJ',
    avatarColor: '#FDF0E0', avatarText: '#7A4A18',
    college: 'VJTI Mumbai', branch: 'Computer Engineering', year: '2nd Year',
    postedAt: '5h ago', responses: 3, status: 'open',
  },
  {
    id: 'r4', title: 'Borrow scientific calculator for tomorrow',
    desc: 'My calculator broke. Need it for Applied Math exam at 10am.',
    category: 'borrow', userId: 'u4', userName: 'Rohan Verma', userInitials: 'RV',
    avatarColor: '#EBE8FB', avatarText: '#3C3289',
    college: 'VJTI Mumbai', branch: 'Electronics', year: '2nd Year',
    postedAt: '6h ago', responses: 4, status: 'open',
  },
  {
    id: 'r5', title: 'Internship prep mentor (placement season)',
    desc: 'Looking for a senior who\'s gone through campus placements. Resume review + mock interviews.',
    category: 'mentor', userId: 'u5', userName: 'Sonal Kadam', userInitials: 'SK',
    avatarColor: '#FCEAEA', avatarText: '#7A2A2D',
    college: 'VJTI Mumbai', branch: 'EXTC', year: '3rd Year',
    postedAt: '1d ago', responses: 2, status: 'open',
  },
  {
    id: 'r6', title: 'DBMS assignment help — ER diagrams',
    desc: 'Confused about ER to relational mapping. Need 1-2 hours of help tonight.',
    category: 'skill', userId: 'u6', userName: 'Tanmay Ahire', userInitials: 'TA',
    avatarColor: '#FDF0E0', avatarText: '#7A4A18',
    college: 'VJTI Mumbai', branch: 'Computer Engineering', year: '2nd Year',
    postedAt: '1d ago', responses: 1, status: 'open',
  },
  {
    id: 'r7', title: 'OS printed notes from last semester',
    desc: 'Anyone have printed OS notes from Tanenbaum? Happy to pay printing cost.',
    category: 'notes', userId: 'u7', userName: 'Meera Patil', userInitials: 'MP',
    avatarColor: '#D8EDDF', avatarText: '#1A4731',
    college: 'VJTI Mumbai', branch: 'IT', year: '3rd Year',
    postedAt: '2d ago', responses: 0, status: 'open',
  },
  {
    id: 'r8', title: 'Ride share to Thane on Sunday',
    desc: 'Heading to Thane around 11am from college gate. Share cab?',
    category: 'ride', userId: 'u8', userName: 'Karan Bose', userInitials: 'KB',
    avatarColor: '#DDF2F4', avatarText: '#0D4650',
    college: 'VJTI Mumbai', branch: 'Civil', year: '4th Year',
    postedAt: '2d ago', responses: 1, status: 'open',
  },
]

export const OFFERS = [
  { id: 'o1', title: 'Share my DSA notes', category: 'notes', userId: 'u9', userName: 'Divya Rao', userInitials: 'DR', avatarColor: '#EBE8FB', avatarText: '#3C3289', desc: 'Detailed handwritten notes for DSA, Algorithms. Happy to share PDFs.', postedAt: '1d ago' },
  { id: 'o2', title: 'Daily ride to campus from Sion', category: 'ride', userId: 'u10', userName: 'Arjun Nair', userInitials: 'AN', avatarColor: '#D8EDDF', avatarText: '#1A4731', desc: 'Leave Sion at 8:15am every weekday. 1 seat available.', postedAt: '3d ago' },
  { id: 'o3', title: 'Figma & UI design tutoring', category: 'skill', userId: 'u11', userName: 'Priya Desai', userInitials: 'PD', avatarColor: '#FDF0E0', avatarText: '#7A4A18', desc: '2+ years of Figma. Can teach basics to advanced prototyping.', postedAt: '4d ago' },
  { id: 'o4', title: 'Placement season mentoring', category: 'mentor', userId: CURRENT_USER.id, userName: CURRENT_USER.name, userInitials: CURRENT_USER.initials, avatarColor: CURRENT_USER.avatarColor, avatarText: CURRENT_USER.avatarText, desc: 'Got placed at a top product company. Can help with DSA prep, resume, and interviews.', postedAt: '5d ago' },
]
