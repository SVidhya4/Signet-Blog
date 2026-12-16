// import { StrictMode } from 'react'
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import store from "./store/store.js";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Home from "./pages/Home.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import DashboardLayout from "./layout/DashboardLayout.jsx";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CreatePost from "./pages/Dashboard/CreatePost.jsx";
import EditPost from "./pages/Dashboard/EditPost.jsx";
import MainLayout from "./layout/MainLayout.jsx";
import PostLayout from "./layout/PostLayout.jsx";
import Post from "./pages/Post.jsx";

const mockPost = {
  $id: "abc123",
  title: "Understanding React",
  slug: "understanding-react",
  category: "Technology",
  excerpt: "A deeper look into React and its rendering model.",

  featuredImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",

  author: {
    name: "Alex Morgan",
    avatarUrl: "",
    bio: "Developer and technology enthusiast.",
  },

  $createdAt: "2026-11-20T10:00:00.000Z",
  readingTime: 8,
  views: 1240,
  likes: 42,

  content: `
    <h2 id="introduction">Introduction</h2>
    <p>React is a JavaScript library for building user interfaces.</p>

    <h2 id="components">Understanding Components</h2>
    <p>Components are the building blocks of React applications.</p>

    <h3 id="reusability">Reusability</h3>
    <p>Reusable components help us maintain consistency.</p>

    <h2 id="conclusion">Conclusion</h2>
    <p>Understanding these fundamentals helps us build better applications.</p>
  `,

  headings: [
    { id: "introduction", text: "Introduction", level: 2 },
    { id: "components", text: "Understanding Components", level: 2 },
    { id: "reusability", text: "Reusability", level: 3 },
    { id: "conclusion", text: "Conclusion", level: 2 },
  ],
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "dashboard",
            element: <DashboardLayout />,
            children: [
              {
                index: true,
                element: <Dashboard />,
              },
              {
                path: "create",
                element: <CreatePost />,
              },
              {
                path: "posts/:id/:slug/edit",
                element: <EditPost />,
              },
            ],
          },
        ],
      },
      {
        element: <MainLayout />,
        children: [
          {
            path: "",
            element: <Home />,
          },
          {
            path: "login",
            element: <Login />,
          },
          {
            path: "signup",
            element: <Signup />,
          },
        ],
      },
      {
        element: <PostLayout />,
        children: [
          {
            path: "post/:id/:slug",
            element: <Post post={mockPost} />,
          },
        ],
      },
    ],
  },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </Provider>,
);
