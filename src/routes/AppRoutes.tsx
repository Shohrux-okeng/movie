import React, { lazy, Suspense } from "react";
import { useRoutes } from "react-router-dom";

const MainLayout  = lazy(() => import("../layout/MainLayout"));
const Home        = lazy(() => import("../features/home/pages/Home"));
const Movies      = lazy(() => import("../features/movies/pages/Movies"));
const MovieDetail = lazy(() => import("../features/movies/pages/MovieDetail"));
const Search      = lazy(() => import("../features/movies/search/Search"));
const Favorites   = lazy(() => import("../features/movies/pages/Favorites"));
const Login       = lazy(() => import("../features/auth/pages/Login"));
const Register    = lazy(() => import("../features/auth/pages/Register"));
const NotFound    = lazy(() => import("../layout/components/NotFound"));

const Fallback = () => (
  <div className="min-h-dvh grid place-items-center">
    <p className="font-display text-3xl text-grad" style={{ animation: "blink 1s ease infinite" }}>
      Yuklanmoqda...
    </p>
  </div>
);

const AppRoutes = () => {
  const routes = useRoutes([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true,           element: <Home /> },
        { path: "movies",        element: <Movies /> },
        { path: "movie/:id",     element: <MovieDetail /> },
        { path: "search",        element: <Search /> },
        { path: "favorites",     element: <Favorites /> },
        { path: "login",         element: <Login /> },
        { path: "register",      element: <Register /> },
        { path: "*",             element: <NotFound /> },
      ],
    },
  ]);

  return <Suspense fallback={<Fallback />}>{routes}</Suspense>;
};

export default React.memo(AppRoutes);
