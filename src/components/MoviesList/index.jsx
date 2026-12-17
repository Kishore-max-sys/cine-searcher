import { useState, useRef, useEffect } from "react";

import moviesApi from "apis/movies";
import useQueryParams from "hooks/useQueryParams";
import { Search } from "neetoicons";
import { Input, Spinner, Typography } from "neetoui";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import routes from "routes";
import buildUrl from "src/utils.js/url";

import MovieCard from "./MovieCard";

const MoviesList = () => {
  const { s } = useQueryParams();
  const history = useHistory();
  const [searchTerm, setSearchTerm] = useState(s || "doraemon");
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const timerRef = useRef(null);

  const moviesParams = { s: searchTerm.trim() || "doraemon" };

  const handleChange = e => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSearchTerm(e.target.value), 350);
  };

  const fetchMovies = async () => {
    try {
      const response = await moviesApi.fetch(moviesParams);
      if (response.error) {
        setMovies([]);
      } else {
        setMovies(response.search);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateQueryParams = () => {
    const queryParams = {
      s: searchTerm.trim() || "doraemon",
    };

    history.replace(buildUrl(routes.movies, queryParams));
  };

  useEffect(() => {
    updateQueryParams();
    fetchMovies();
  }, [searchTerm]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="my-8 flex flex-col items-center justify-center">
      <Input
        className="neeto-ui-rounded box-border inline-block w-full max-w-6xl border-[#ddd] px-4 pb-8"
        defaultValue={searchTerm}
        placeholder="Search movies, e.g. Doraemon"
        prefix={<Search className="neeto-ui-text-gray-50" />}
        onChange={handleChange}
      />
      {movies.length > 0 ? (
        <div className="m-t-0 grid w-full max-w-5xl grid-cols-4 justify-center gap-x-5 gap-y-10">
          {movies.map(movie => (
            <MovieCard key={movie.imdbId} {...movie} />
          ))}
        </div>
      ) : (
        <Typography>Movie not found!</Typography>
      )}
    </div>
  );
};

export default MoviesList;
