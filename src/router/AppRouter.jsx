import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import PageNotFound from "../page/pageNotFound/PageNotFound";
import Loading from "../components/utlity/Loading";
const HomePage = lazy(() => import("../page/home/HomePage"));
const CharacterDetailsPage = lazy(() =>
  import("../page/character/CharacterDetailsPage")
);

const AppRouter = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/character/:id" element={<CharacterDetailsPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
