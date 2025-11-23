import React, { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Loading from "./components/Loading";

// Lazy load pages
const HomePage = lazy(() => import("./pages/User/Marketing/HomePage"));
const NotFoundPage = lazy(() => import("./pages/User/NotFoundPage"));



// Wrapper to add Suspense to each page individually
const withSuspense = (Component, fallback) => {
  return (
    <Suspense fallback={fallback}>
      <Component />
    </Suspense>
  );
};

const router = createBrowserRouter([
   {
    path: "/",
    element: withSuspense(HomePage, <Loading/>),
  },
  {
    path: "*",
    element: withSuspense(NotFoundPage, <div>Page not found...</div>),
  },
]);

function App() {
  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}

export default App;
