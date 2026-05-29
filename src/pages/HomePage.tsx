import { useCallback, useEffect,useState,useRef} from "react"
import Loader from "../components/feedback/Loader"
import ErrorMessage from "../components/feedback/ErrorMessage"
import MovieGrid from "../features/movies/components/MovieGrid"
import { getPopularMovies,searchMovies } from "../features/movies/movieService"
import type { Movie } from "../features/movies/movie.types"
import SearchBar from "../features/search/components/SearchBar"
import useDebounce from "../hooks/useDebounce"
import useInfiniteScroll from "../hooks/useInfiniteScroll"
import axios from "axios"

export default function HomePage(){
  const[movies,setMovies]=useState<Movie[]>([]);
  const[initialLoading,setInitialLoading]=useState(false);
  const[loadMoreLoading,setLoadMoreLoading]=useState(false);
  const[error,setError]=useState("");
  const[search,setSearch]=useState("");
  const[page,setPage]=useState(1);
  const[hasMore,setHasMore]=useState(true);
  const debouncedSearch=useDebounce(search,500);
  const abortRef=useRef<AbortController|null>(null);
  const isFetchingRef=useRef(false);
  const observerLockRef=useRef(false);
  const activeQueryRef=useRef("");
  const isSearchMode= debouncedSearch.trim() !=="";

  const fetchMovies=useCallback(async()=>{
    if(isFetchingRef.current || (page!==1 && !hasMore))return;

    try{
      isFetchingRef.current=true;
      abortRef.current?.abort();

      const controller=new AbortController();
      abortRef.current=controller;

      setError("");
      if(page===1){
        setInitialLoading(true);
      }else{
        setLoadMoreLoading(true);
      }

      const currentPage=page;
      const data=isSearchMode 
                ? await searchMovies(debouncedSearch,currentPage,controller.signal)
                : await getPopularMovies(currentPage,controller.signal);
      setMovies((prev)=>{
        const merged = currentPage === 1
            ? data.results
            : [
              ...prev,
              ...data.results,
            ];

            return merged.filter(
              (
                movie:Movie,
                index:number,
                self:Movie[]
              )=> index===self.findIndex(
                (m:Movie)=>m.id === movie.id
              )
            );
      }
      );

      setHasMore(
        currentPage<data.total_pages
      );
      
    }
    catch(error){
      if(axios.isCancel(error))return;
      setError("Failed to fetch movies");
    }
    finally{
      isFetchingRef.current=false;
      observerLockRef.current=false;
      if (page === 1) {
        setInitialLoading(false);
      } else {
        setLoadMoreLoading(false);
      }
    }
  },[
    debouncedSearch,
    hasMore,
    isSearchMode,
    page,
  ]);

  useEffect(() => {
    abortRef.current?.abort();

    activeQueryRef.current=debouncedSearch;
    observerLockRef.current=false;
    isFetchingRef.current=false;

    const resetAndFetch=async()=>{
      const resetPage=1;
      setMovies([]);
      setHasMore(true);
      setPage(resetPage);
    };
    resetAndFetch();
  }, [debouncedSearch]);

  useEffect(() => {
    const run = async()=>{
      await fetchMovies();
    }

    run();
  },[fetchMovies]);
    

    const loadMore=useCallback(()=>{
      if(observerLockRef.current || !hasMore || initialLoading || loadMoreLoading){
        return;
      }

      observerLockRef.current=true;
      setPage((prev)=>prev+1);
    },
      [
        hasMore,
        initialLoading,
        loadMoreLoading,
      ]
  );

    const bottomRef=useInfiniteScroll({
      onIntersect:loadMore,
      enabled:hasMore && !initialLoading && !loadMoreLoading,
    });


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">
        CineStream
      </h1>

      <SearchBar
        value={search}
        onChange={(e) => {
          setSearch(
            e.target.value
          );
        }}
      />

      {error && (
        <ErrorMessage message={error}/>
       )}

       {initialLoading ? (
        <Loader/>

       ) : (
        
        <>
        <MovieGrid movies={movies}/>

        {loadMoreLoading && (
          <Loader/>
        )}

        <div ref={bottomRef} className="h-10"/>

        </>  
       )}

    </div>
  );
}