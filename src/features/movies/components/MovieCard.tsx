import { Link } from "react-router-dom";
import type { Movie } from "../movie.types";
import useFavorites from "../hooks/useFavorites";

interface Props{
    movie:Movie;
}

export default function MovieCard({
    movie,
}:Props){

    const imageBase = import.meta.env.VITE_TMDB_IMAGE_URL;
    const {toggleFavorite,isFavorite}=useFavorites();

    const favorite=isFavorite(movie.id);

    return (
        <Link
            to={`/movie/${movie.id}`}
        >
            <article className="relative overflow-hidden rounded-xl bg-zinc-900 shadow-lg transition hover:scale-[1.02] hover:shadow-xl">
                {movie.poster_path ? (
                    <>
                    <img
                        src={`${imageBase}${movie.poster_path}`}
                        alt={movie.title}
                        loading="lazy"
                        className="h-80 w-full object-cover"
                    />
                    <button
                    onClick={(e)=>{
                        e.preventDefault();
                        toggleFavorite(movie);
                    }}
                    className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-2 text-xl transition hover:scale-110"
                    >
                        {favorite ? "❤️" : "🤍"}
                    </button>
                    </>
                ) : (
                    <div className="flex h-80 items-center justify-center bg-zinc-800 text-sm text-zinc-400">
                        No Image
                    </div>
                )}

                <div className="space-y-2 p-4">
                    <h3 className="line-clamp-1 font-semibold text-white">
                        {movie.title}
                    </h3>

                    <div className="flex items-center justify-between text-sm text-zinc-400">
                        <span>
                            {movie.release_date?.slice(0,4)}
                        </span>

                        <span>
                            ⭐{" "}
                            {movie.vote_average.toFixed(1)}
                        </span>
                    </div>
                </div>
            </article>
        </Link>
    );
}