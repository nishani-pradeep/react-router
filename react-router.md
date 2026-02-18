# React Router 6 - Complete Guide

## What is React Router?

React Router allows you to create different "pages" in your React app without reloading the page. It's client-side routing for single-page applications.

**Without Router:**
- Your app shows the same component always
- No URL changes

**With Router:**
- `/home` → Shows Home component
- `/about` → Shows About component
- `/contact` → Shows Contact component
- URL changes, but page doesn't reload

---

## Installation

```bash
npm install react-router-dom
```

---

## Basic Routing - Three Components

### Step 1: Create Three Components

**Home.js:**
```javascript
function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the home page!</p>
    </div>
  );
}

export default Home;
```

**About.js:**
```javascript
function About() {
  return (
    <div>
      <h1>About Page</h1>
      <p>This is the about page.</p>
    </div>
  );
}

export default About;
```

**Contact.js:**
```javascript
function Contact() {
  return (
    <div>
      <h1>Contact Page</h1>
      <p>Get in touch with us!</p>
    </div>
  );
}

export default Contact;
```

---

### Step 2: Set Up Router

**App.js:**
```javascript
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### How It Works:
- `BrowserRouter` - Wraps your entire app, enables routing
- `Routes` - Container for all Route components
- `Route` - Defines URL path and which component to show
- `Link` - Navigation link (like `<a>` but doesn't reload page)
- `path` - URL path to match
- `element` - Component to render when path matches

---

## Protected Routes (Authentication-Based)

### The Concept:

```
User not logged in → Visits /dashboard → Redirect to /login
User logged in     → Visits /dashboard → Show Dashboard
```

---

### Step 1: Create Login Page

**Login.js:**
```javascript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Simple authentication check
    if (username === 'admin' && password === 'password') {
      // Save authentication status
      localStorage.setItem('isAuthenticated', 'true');

      // Redirect to dashboard
      navigate('/dashboard');
    } else {
      alert('Invalid credentials!');
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username (admin)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password (password)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Login</button>
      </form>
      <p>Hint: username: admin, password: password</p>
    </div>
  );
}

export default Login;
```

---

### Step 2: Create Protected Dashboard

**Dashboard.js:**
```javascript
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove authentication status
    localStorage.removeItem('isAuthenticated');

    // Redirect to login
    navigate('/login');
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>This is a protected page. Only logged-in users can see this.</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
```

---

### Step 3: Create ProtectedRoute Component

**ProtectedRoute.js:**
```javascript
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  // Check if user is authenticated
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, show the protected component
  return children;
}

export default ProtectedRoute;
```

### How ProtectedRoute Works:
1. Checks if user is logged in (reads from localStorage)
2. If not logged in → Redirects to `/login` using `<Navigate>`
3. If logged in → Shows the protected component (`children`)

---

### Step 4: Use ProtectedRoute in App

**App.js (Updated):**
```javascript
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link> |
        <Link to="/dashboard">Dashboard</Link> |
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

---

## Route Types

### 1. Default Route (Home Page)

```javascript
<Route path="/" element={<Home />} />
```
- Matches when URL is exactly `/`
- Usually your home/landing page

---

### 2. 404 Page (Catch-All Route)

**NotFound.js:**
```javascript
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Go Home</Link>
    </div>
  );
}

export default NotFound;
```

**In Routes:**
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />

  {/* This catches ALL unmatched routes */}
  <Route path="*" element={<NotFound />} />
</Routes>
```

`path="*"` matches any URL that wasn't matched by other routes.

---

### 3. Dynamic Routes (URL Parameters)

**Route with Parameter:**
```javascript
<Route path="/user/:id" element={<User />} />
```

**User.js:**
```javascript
import { useParams } from 'react-router-dom';

function User() {
  const { id } = useParams();  // Extract 'id' from URL

  return (
    <div>
      <h1>User Profile</h1>
      <p>User ID: {id}</p>
    </div>
  );
}

export default User;
```

**How It Works:**
- URL: `/user/123` → `id = 123`
- URL: `/user/456` → `id = 456`
- `:id` is a placeholder that matches any value

---

### 4. Nested Routes

```javascript
<Route path="/products" element={<Products />}>
  <Route path="laptop" element={<Laptop />} />
  <Route path="phone" element={<Phone />} />
</Route>
```

**Products.js needs `<Outlet>`:**
```javascript
import { Outlet } from 'react-router-dom';

function Products() {
  return (
    <div>
      <h1>Products</h1>
      <Outlet />  {/* Nested routes render here */}
    </div>
  );
}
```

**URLs:**
- `/products` → Shows Products component
- `/products/laptop` → Shows Products + Laptop component
- `/products/phone` → Shows Products + Phone component

---

### 5. Redirect Route

```javascript
import { Navigate } from 'react-router-dom';

// Redirect old URL to new URL
<Route path="/old-about" element={<Navigate to="/about" replace />} />
```

When user visits `/old-about`, they're redirected to `/about`.

---

## Navigation Methods

### 1. Link Component (Declarative Navigation)

```javascript
import { Link } from 'react-router-dom';

<Link to="/about">Go to About</Link>
```

- Creates clickable link
- Doesn't reload page
- Use for navigation menus, buttons

---

### 2. useNavigate Hook (Programmatic Navigation)

```javascript
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();

  const handleSubmit = () => {
    // Do some work...

    // Then navigate
    navigate('/success');
  };

  return <button onClick={handleSubmit}>Submit</button>;
}
```

**When to use:**
- After form submission
- After API call completes
- Conditional navigation based on logic
- Navigate after some action

**Navigate with state:**
```javascript
navigate('/profile', { state: { userId: 123 } });
```

---

### 3. Navigate Component (Redirect)

```javascript
import { Navigate } from 'react-router-dom';

function OldPage() {
  return <Navigate to="/new-page" replace />;
}
```

**When to use:**
- Redirect from one page to another
- Protected routes (redirect if not authenticated)
- `replace` prop replaces current history entry (can't go back)

---

## Hooks

### 1. useParams - Get URL Parameters

```javascript
import { useParams } from 'react-router-dom';

function User() {
  const { id } = useParams();
  return <h1>User ID: {id}</h1>;
}

// URL: /user/123 → id = 123
```

---

### 2. useNavigate - Navigate Programmatically

```javascript
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();

  const goBack = () => navigate(-1);  // Go back one page
  const goForward = () => navigate(1); // Go forward one page
  const goHome = () => navigate('/');  // Go to home

  return (
    <div>
      <button onClick={goBack}>Back</button>
      <button onClick={goHome}>Home</button>
    </div>
  );
}
```

---

### 3. useLocation - Get Current Location

```javascript
import { useLocation } from 'react-router-dom';

function MyComponent() {
  const location = useLocation();

  console.log(location.pathname);  // e.g., "/about"
  console.log(location.search);    // e.g., "?name=John"
  console.log(location.state);     // State passed via navigate

  return <p>Current path: {location.pathname}</p>;
}
```

---

## Complete Example

**App.js (All Features Combined):**
```javascript
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import User from './pages/User';
import NotFound from './pages/NotFound';
import ProtectedRoute from './ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      {/* Navigation Bar */}
      <nav style={{ padding: '20px', background: '#f0f0f0' }}>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link> |
        <Link to="/dashboard">Dashboard</Link> |
        <Link to="/login">Login</Link>
      </nav>

      {/* Main Content */}
      <div style={{ padding: '20px' }}>
        <Routes>
          {/* Default/Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />

          {/* Dynamic Route */}
          <Route path="/user/:id" element={<User />} />

          {/* Protected Route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Redirect */}
          <Route path="/old-about" element={<Navigate to="/about" replace />} />

          {/* 404 - Must be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
```

---

## Key Concepts Summary

### Components:
- `BrowserRouter` - Wraps entire app
- `Routes` - Container for Route components
- `Route` - Defines path and component to render
- `Link` - Navigation link
- `Navigate` - Redirect component
- `Outlet` - Renders nested routes

### Hooks:
- `useNavigate()` - Navigate programmatically
- `useParams()` - Get URL parameters
- `useLocation()` - Get current location info

### Route Types:
- **Public Route:** Anyone can access
- **Protected Route:** Requires authentication
- **Default Route:** `/` (home page)
- **404 Route:** `*` (catches all unmatched)
- **Dynamic Route:** `/user/:id` (with parameters)
- **Redirect Route:** Redirects to another path

---

## Testing the App

1. **Start the app:**
   ```bash
   npm start
   ```

2. **Test public routes:**
   - Visit `/` → Should show Home
   - Visit `/about` → Should show About
   - Visit `/contact` → Should show Contact

3. **Test protected route:**
   - Visit `/dashboard` without login → Redirects to `/login`
   - Login with `admin` / `password`
   - Visit `/dashboard` → Shows Dashboard

4. **Test dynamic route:**
   - Visit `/user/123` → Shows User ID: 123
   - Visit `/user/456` → Shows User ID: 456

5. **Test 404:**
   - Visit `/random-url` → Shows 404 page

---

## Common Patterns

### Pattern 1: NavLink (Active Link Styling)

```javascript
import { NavLink } from 'react-router-dom';

<NavLink
  to="/about"
  className={({ isActive }) => isActive ? 'active' : ''}
>
  About
</NavLink>
```

`NavLink` adds `active` class to current page link.

---

### Pattern 2: Programmatic Navigation After Action

```javascript
function CreatePost() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await createPost(data);
    navigate('/posts');  // Go to posts list after creating
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

---

### Pattern 3: Multiple Protected Routes

```javascript
<Routes>
  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
  <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
</Routes>
```

---

## Best Practices

1. **Always wrap app with `BrowserRouter`**
2. **Place `Route path="*"` last** (404 route)
3. **Use `Link` for navigation**, not `<a>` tags
4. **Protected routes should check auth first**
5. **Use `useNavigate` for programmatic navigation**
6. **Pass state via navigate when needed**
7. **Clean up auth state on logout**

---

## Troubleshooting

**Issue:** Routes not working
- Solution: Make sure app is wrapped with `<BrowserRouter>`

**Issue:** 404 page shows for all routes
- Solution: Place `<Route path="*">` at the end

**Issue:** Protected route doesn't redirect
- Solution: Check if `ProtectedRoute` logic is correct

**Issue:** Can't access URL parameters
- Solution: Use `useParams()` hook

**Issue:** Navigation doesn't work
- Solution: Use `<Link>` instead of `<a>` tags
