import { useState } from "react";

import PageLoader from "components/commons/PageLoader";
import { useFetchMovies } from "hooks/reactQuery/useMoviesApi";
import useFuncDebounce from "hooks/useFuncDebounce";
import useQueryParams from "hooks/useQueryParams";
import { Search } from "neetoicons";
import { Input, Typography } from "neetoui";
import { useHistory } from "react-router";
import routes from "routes";
import buildUrl from "src/utils.js/url";
import useSearchHistoryStore from "stores/useSearchHistoryStore";

import MovieCard from "./MovieCard";

const MoviesList = () => {
  const { s: searchTerm = "" } = useQueryParams();
  const history = useHistory();
  const [searchKey, setSearchKey] = useState(searchTerm);

  const addSearchText = useSearchHistoryStore(store => store.addSearchText);

  const moviesParams = { s: searchTerm.trim() || "doraemon" };
  const { data: { search: movies = [], error } = {}, isLoading } =
    useFetchMovies(moviesParams);

  const updateQueryParams = useFuncDebounce(value => {
    const queryParams = {
      s: value.trim(),
    };

    setSearchKey(value);

    addSearchText(value);

    history.replace(buildUrl(routes.movies, queryParams));
  });

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <div className="my-8 flex flex-col items-center justify-center">
      <Input
        className="neeto-ui-rounded box-border inline-block w-full max-w-6xl border-[#ddd] px-4 pb-8"
        placeholder="Search movies, e.g. Doraemon"
        prefix={<Search className="neeto-ui-text-gray-50" />}
        value={searchKey}
        onChange={({ target: { value } }) => {
          updateQueryParams(value);
          setSearchKey(value);
        }}
      />
      {error ? (
        <Typography>Movie not found!</Typography>
      ) : (
        <div className="m-t-0 grid w-full max-w-5xl grid-cols-4 justify-center gap-x-5 gap-y-10">
          {movies.map(movie => (
            <MovieCard key={movie.imdbId} {...movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MoviesList;
