export interface Movie{
    id:number;
    title:string;
    overview:string;
    poster_path:string | null;
    backdrop_path:string;
    release_date:string;
    runtime:number;
    vote_average:number;
}