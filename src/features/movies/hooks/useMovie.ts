import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../../shared/api";

export const useMovie = () => {
  // --- Sizning original kodingiz, o'zgarishsiz ---
  const getMovies = (search?: string) =>
    useQuery({
      queryKey: ["movie-key", search],
      queryFn: () =>
        api
          .get(search ? `/search/movie?query=${search}` : "/discover/movie")
          .then((res) => res.data),
    });

  const createMovie = useMutation({
    mutationFn: (data: any) => api.post("/discover/movie", data),
  });

  // --- Saytga kerak bo'lgani uchun qo'shilgan qo'shimcha hooklar ---

  // Bitta filmning to'liq tafsilotlari (aktyorlar, treyler, o'xshash filmlar bilan)
  const getMovieById = (id?: string) =>
    useQuery({
      queryKey: ["movie-detail-key", id],
      queryFn: () =>
        api
          .get(`/movie/${id}`, {
            params: { append_to_response: "credits,videos,similar" },
          })
          .then((res) => res.data),
      enabled: !!id,
    });

  // Bu hafta trend bo'layotgan filmlar (bosh sahifa uchun)
  const getTrending = () =>
    useQuery({
      queryKey: ["movie-trending-key"],
      queryFn: () => api.get("/trending/movie/week").then((res) => res.data),
    });

  // Janr/sahifa bo'yicha filtrlangan ro'yxat (Filmlar katalogi uchun)
  const getDiscover = (genreId?: string, page = 1) =>
    useQuery({
      queryKey: ["movie-discover-key", genreId, page],
      queryFn: () =>
        api
          .get("/discover/movie", {
            params: {
              with_genres: genreId || undefined,
              page,
              sort_by: "popularity.desc",
            },
          })
          .then((res) => res.data),
    });

  return { getMovies, createMovie, getMovieById, getTrending, getDiscover };
};
