import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

const fetchPopularMovies = () => {
  return api.get(`/movie/popular`);
};

export const usePopularMoviesQuery = () => {
  return useQuery({
    queryKey: ["movie_popular"],
    queryFn: fetchPopularMovies,
    select: (result) => result.data,
  });
};

// const fetchTopRatedMovies = () => {
//   return api.get(`/movie/top_rated`);
// };

// export const useTopRatedMoviesQuery = () => {
//   return useQuery({
//     queryKey: ["movie_top_rated"],
//     queryFn: fetchTopRatedMovies,
//     select: (result) => result.data,
//   });
// };

// // import { useQuery } from "@tanstack/react-query";
// // import api from "../utils/api";

// // const fetchTopRatedMovies = () => {
// //   return api.get(`/movie/top_rated`);
// // };

// // export const useTopRatedMoviesQuery = () => {
// //   return useQuery({
// //     queryKey: ["movie_top_rated"],
// //     queryFn: fetchTopRatedMovies,
// //     select: (result) => result.data,
// //   });
// // };
