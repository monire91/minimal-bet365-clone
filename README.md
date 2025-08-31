Features

Header: Logo, navigation (Sports, Live, Casino), language switcher (EN/FA), and theme toggle.
Main Section: Dynamic match cards showing team names, start time, betting odds, and favorites toggle.
Sidebar: Responsive category navigation (Favorites, Football, Tennis, Basketball) synced with tabs.
Footer: Links for About, Contact, and Terms.
Multi-language Support: i18n with English and Persian translations, dynamic routing (/[lang]).
State Management: Redux Toolkit for managing matches, favorites, and active tab.
Responsive Design: Optimized for mobile and desktop with Tailwind CSS.
Dark Mode: Theme switching via next-themes.
SEO: Configured with metadata (title, description, keywords).
Code Quality: ESLint and Prettier ensure clean code; npm run lint passes without errors.

Architecture

Components:

MatchCard: Reusable component for match details with favorite toggle.
Tabs/Tab: Reusable components for tabbed navigation and match display.
Header, Sidebar, Footer: Layout components for structure and navigation.
ThemeToggle: Manages light/dark mode switching.


Redux:

matchesSlice: Manages mock match data, favorites, and active tab state.
selectors: Memoized selectors with reselect for efficient filtering (favorites, categories).
StoreProvider: Wraps app with Redux store for state persistence.


i18n: @formatjs/intl-localematcher and negotiator for language detection, with en.json and fa.json dictionaries.
Middleware: Redirects to appropriate language route (/en or /fa) based on user’s Accept-Language header.
Styling: Tailwind CSS with custom variables for light/dark themes, typography, and spacing.
Type Safety: TypeScript with strict mode for robust typing (Dict, Match, etc.).

Setup

Clone: git clone <repository-url>
Install: npm install
Run: npm run dev
Open: http://localhost:3000

Scripts

npm run dev: Start dev server.
npm run build: Build production.
npm run start: Run production.
npm run lint: Run ESLint.
npm run format: Format with Prettier.

Notes

Focuses on clean code and modularity, not exact Bet365 design replication.
Mock match data stored in Redux.
Supports LTR (English) and RTL (Persian) layouts.