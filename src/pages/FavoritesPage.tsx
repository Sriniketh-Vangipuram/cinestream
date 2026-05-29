import MovieGrid from "../features/movies/components/MovieGrid"
import useFavorites from "../features/movies/hooks/useFavorites";

export default function FavoritesPage (){ 
  const {favorites}=useFavorites();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">
        Favorites
      </h1>

      {favorites.length===0 ?(
        <p className="text-zinc-400">
          No favorite movies yet.
        </p>
      )  : (
        <MovieGrid movies={favorites}/>
      )}
    </div>
  )
}

