# Client Dashboard - WellnessZ

A modern, responsive client dashboard built with Next.js, JavaScript, and Tailwind CSS. This application displays a list of users in a card layout and allows viewing detailed user information in a clean, intuitive interface.

## Features

- ✅ **Dashboard Page**: Display users in a responsive card layout
- ✅ **User Details Modal**: View comprehensive user information
- ✅ **Responsive Design**: Fully responsive for mobile and desktop
- ✅ **Loading States**: Smooth loading indicators
- ✅ **Error Handling**: User-friendly error messages with retry functionality
- ✅ **Empty States**: Clear messaging when no data is available
- ✅ **Status Indicators**: Visual status badges (Active/Inactive)
- ✅ **Smooth Transitions**: Subtle hover and transition effects
- ✅ **Clean UI**: Modern design with consistent spacing and typography

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript (JSX)
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **API**: JSONPlaceholder (https://jsonplaceholder.typicode.com/users)

## Setup Steps

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository** (or navigate to the project directory):

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
wellnessZ/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.jsx           # Root layout component
│   └── page.jsx             # Main dashboard page
├── components/
│   ├── EmptyState.jsx       # Empty state component
│   ├── ErrorState.jsx       # Error state component
│   ├── LoadingSpinner.jsx   # Loading spinner component
│   ├── UserCard.jsx         # User card component
│   └── UserDetailsModal.jsx # User details modal
├── lib/
│   └── api.js               # API utilities
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## Approach & Assumptions

### Design Decisions

1. **Card Layout Only**: Implemented a clean card layout that works beautifully on all screen sizes
2. **Status Logic**: Since the API doesn't provide user status, I implemented a simple mock logic based on user ID (even = Active, odd = Inactive)
3. **Modal vs Page**: Chose modal for user details to maintain context and provide a smoother user experience
4. **Component Structure**: Created reusable components for states (loading, error, empty) to maintain consistency
5. **Responsive Design**: Used Tailwind's responsive utilities to ensure the dashboard works seamlessly on all devices

### API Integration

- Used Axios for HTTP requests with proper error handling
- Implemented timeout and error handling for network issues
- Fetches fresh user data when opening details modal to ensure data consistency

### State Management

- Used React hooks (useState, useEffect) for local state management
- Separate loading states for main list and modal to provide better UX
- Proper error state handling with retry functionality

### UI/UX Considerations

- Consistent color scheme using Tailwind's primary colors
- Smooth transitions and hover effects for better interactivity
- Accessible components with proper ARIA labels
- Keyboard support (Escape to close modal)
- Clear visual hierarchy with proper spacing and typography
- Responsive grid layout: 1 column on mobile, 2 on tablet, 3 on desktop

## What I Would Improve (Given More Time)

1. **Pagination**: Implement pagination for better performance with large datasets
2. **Skeleton Loaders**: Replace spinner with skeleton loaders for better perceived performance
3. **Add User Form**: Implement a form to add mock users (frontend-only)
4. **Sorting**: Add ability to sort users by name, email, or status
5. **Caching**: Implement React Query or SWR for better data caching and synchronization
6. **E2E Tests**: Add end-to-end tests using Cypress or Playwright
7. **Dark Mode**: Implement dark mode toggle
8. **Export Functionality**: Add ability to export user data as CSV/JSON
9. **Accessibility**: Further improve accessibility with better keyboard navigation and screen reader support
10. **Performance**: Implement virtualization for large lists using react-window
11. **Error Boundaries**: Add React Error Boundaries for better error handling
12. **Analytics**: Add basic analytics to track user interactions

## Code Quality

- ✅ JavaScript (JSX) for simplicity and flexibility
- ✅ Clean component structure with separation of concerns
- ✅ Reusable components
- ✅ Meaningful variable and function names
- ✅ Comments where logic is not obvious
- ✅ Consistent code formatting
- ✅ Proper error handling

