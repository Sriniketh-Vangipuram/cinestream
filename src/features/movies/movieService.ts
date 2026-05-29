import tmdb from "../../api/tmdb";

export const getPopularMovies = async (
  page = 1,
  signal?:AbortSignal
) => {
    const response = await tmdb.get(
      "/movie/popular",
      {
        params: {
          page,
        },
        signal,
      }
    );

    return response.data;
};

export const searchMovies = async (
  query: string,
  page = 1,
  signal?:AbortSignal
) => {
  const response = await tmdb.get(
    "/search/movie",
    {
      params: {
        query,
        page,
      },
      signal,
    }
  );

  return response.data;
};

export const getMovieDetails=async(movieId:number,signal?:AbortSignal)=>{
  const response=await tmdb.get(
    `/movie/${movieId}`,
    {
      signal,
    }
  );

  return response.data;
}