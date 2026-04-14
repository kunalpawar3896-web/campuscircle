# CampusCircle 🎓

A hyperlocal peer-help platform for college students. Built as a Design Thinking & Innovation project.

## Features
- **Feed** — Browse & filter help requests by category (Notes, Ride, Skill, Borrow, Mentor)
- **Post Requests** — Ask your campus community for help
- **Offer Help** — List what you can offer to peers
- **Request Detail** — View full details, respond to requests
- **My Profile** — Track your activity and trust score

## Tech Stack
- React 18 + React Router v6
- Vite (build tool)
- Lucide React (icons)
- No backend — local state (ready for Firebase/Supabase integration)

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploying

### Vercel (recommended, free)
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import repo
3. Vite is auto-detected — click Deploy
4. Done! Your site is live.

### Netlify
1. Run `npm run build`
2. Drag the `dist/` folder to netlify.com/drop
3. Done!

### GitHub Pages
1. Add `base: '/campuscircle/'` to vite.config.js
2. Run `npm run build`
3. Deploy `dist/` to gh-pages branch

## Extending This Project

To add a real backend:
- **Firebase Firestore** — replace mock data with real-time DB
- **Firebase Auth** — add Google login with college email verification
- **Notifications** — alert users when someone responds to their request

## Project Structure
```
src/
  components/
    AppContext.jsx   # Global state management
    Navbar.jsx       # Top navigation
    RequestCard.jsx  # Reusable request card
    Toast.jsx        # Notification toasts
  pages/
    Landing.jsx      # Home/marketing page
    Feed.jsx         # Main requests feed
    RequestDetail.jsx # Single request view
    OfferHelp.jsx    # Browse & post offers
    Profile.jsx      # User profile
  data/
    mockData.js      # Sample data & constants
```

---
Built for Design Thinking & Innovation · VJTI Mumbai
