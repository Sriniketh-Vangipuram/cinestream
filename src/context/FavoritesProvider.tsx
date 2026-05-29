import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import FavoritesContext from "./FavoritesContext";
import type { Movie } from "../features/movies/movie.types";

const STORAGE_KEY =
  "cinestream-favorites";

interface Props {
  children: ReactNode;
}

export default function FavoritesProvider({
  children,
}: Props) {

  const [favorites, setFavorites] =
    useState<Movie[]>(() => {
      const stored =
        localStorage.getItem(STORAGE_KEY);

      return stored
        ? JSON.parse(stored)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const toggleFavorite = (
    movie: Movie
  ) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (m) => m.id === movie.id
      );

      if (exists) {
        return prev.filter(
          (m) => m.id !== movie.id
        );
      }

      return [
        ...prev,
        movie,
      ];
    });
  };

  const isFavorite = (
    movieId: number
  ) => {
    return favorites.some(
      (m) => m.id === movieId
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}