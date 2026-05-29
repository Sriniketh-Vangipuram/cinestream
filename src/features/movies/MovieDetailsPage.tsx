import {useEffect,useState} from 'react'
import { useParams } from 'react-router-dom'
import type { Movie } from './movie.types';
import { getMovieDetails } from './movieService';
import Loader from '../../components/feedback/Loader';
import ErrorMessage from '../../components/feedback/ErrorMessage';

const MovieDetailsPage = () => {

    const {id}= useParams();

    const[movie,setMovie]=useState<Movie | null>(null);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");

    useEffect(()=>{
        const fetchMovie=async()=>{
            try{
                setLoading(true);
                setError("");
                const data=await getMovieDetails(Number(id));
                setMovie(data);
            }
            catch{
                setError("Failed to fetch movie");
            }
            finally{
                setLoading(false);
            }
        };

        if(id){
            fetchMovie();
        }
    },[id]);

    if(loading)return <Loader/>;
    if(error){
        return (
            <ErrorMessage message={error}/>
        );
    }

    if(!movie)return null;

    const imageBase=import.meta.env.VITE_TMDB_IMAGE_URL;

    return (
  <div className="space-y-8 text-white">

    {movie.backdrop_path && (
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={`${imageBase}${movie.backdrop_path}`}
          alt={movie.title}
          className="h-87 w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>
    )}

    <div className="grid gap-8 md:grid-cols-[300px_1fr]">

      <div>
        {movie.poster_path ? (
          <img
            src={`${imageBase}${movie.poster_path}`}
            alt={movie.title}
            className="rounded-xl shadow-xl"
          />
        ) : (
          <div className="flex h-[450px] items-center justify-center rounded-xl bg-zinc-800 text-zinc-400">
            No Image
          </div>
        )}
      </div>

      <div className="space-y-5">

        <h1 className="text-4xl font-bold">
          {movie.title}
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-zinc-300">

          <span>
            ⭐{" "}
            {movie.vote_average.toFixed(1)}
          </span>

          <span>
            ⏱{" "}
            {movie.runtime} mins
          </span>

          <span>
            📅{" "}
            {movie.release_date?.slice(
              0,
              4
            )}
          </span>

        </div>

        <div>
          <h2 className="mb-2 text-lg font-semibold">
            Overview
          </h2>

          <p className="leading-7 text-zinc-300">
            {movie.overview}
          </p>
        </div>

      </div>
    </div>
  </div>
);
}

export default MovieDetailsPage