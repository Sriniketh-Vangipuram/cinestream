import { Routes,Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import FavoritesPage from "../pages/FavoritesPage";
import MainLayout from "../layouts/MainLayout";
import MovieDetailsPage from "../features/movies/MovieDetailsPage";

export default function AppRouter(){
    return (
        <Routes>
            <Route path="/" element={<MainLayout/>}>
                <Route index element={<HomePage/>}/>
                <Route path="favorites" element={<FavoritesPage/>}/>
                <Route path="movie/:id" element={<MovieDetailsPage/>}/>
            </Route>
        </Routes>
    )
}