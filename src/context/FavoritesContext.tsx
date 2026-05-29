import { createContext } from "react";
import type { Movie } from "../features/movies/movie.types";

interface FavoritesContextType {
  favorites: Movie[];
  toggleFavorite: (movie: Movie) => void;
  isFavorite: (movieId: number) => boolean;
}

const FavoritesContext =
  createContext<FavoritesContextType | null>(null);

export default FavoritesContext;