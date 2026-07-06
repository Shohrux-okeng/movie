export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count?: number;
  release_date?: string;
  genre_ids?: number[];
  genres?: Genre[];
  runtime?: number;
  tagline?: string;
}

export interface MovieListResponse {
  page: number;
  total_pages: number;
  total_results: number;
  results: Movie[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface Video {
  key: string;
  site: string;
  type: string;
}

export interface MovieDetail extends Movie {
  credits?: { cast: CastMember[] };
  similar?: MovieListResponse;
  videos?: { results: Video[] };
}
