import { useState } from "react";

import PageLoader from "components/commons/PageLoader";
import { useFetchMovies } from "hooks/reactQuery/useMoviesApi";
import { Button, Typography, Modal } from "neetoui";
import useViewHistoryStore from "stores/useViewHistoryStore";

import MovieDetails from "./MovieDetails";

const MovieCard = ({ poster, title, type, year, imdbId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const addMovie = useViewHistoryStore(store => store.addMovie);

  const params = {
    s: "",
    i: imdbId,
  };

  const { data: movie = {}, isLoading } = useFetchMovies(params, {
    enabled: isOpen,
  });

  const typePascalCase = type.charAt(0).toUpperCase() + type.slice(1);
  const handleClick = async () => {
    addMovie(movie);
    setIsOpen(true);
  };

  return (
    <>
      <div
        className="neeto-ui-rounded shadow-gray-800 flex flex-col items-start gap-1 bg-white opacity-100 shadow-xl"
        onClick={handleClick}
      >
        <img
          alt={title}
          className="mb-4 h-40 w-32 self-center object-contain"
          src={poster}
          onError={e => {
            e.currentTarget.src = "/placeholder.png";
          }}
        />
        <Typography className="hyphens-none ml-4 break-normal text-left font-inter text-base font-bold">
          {title.replaceAll("-", "-\u2060").replace(/ (\d+)/g, "\u00A0$1")}
        </Typography>
        <Typography className="neeto-ui-text-gray-500 mb-1 ml-4 font-inter font-medium">
          {typePascalCase} • {year}
        </Typography>
        <Button
          className=" mb-4 ml-4 mt-auto bg-gray-50 font-medium text-blue-800"
          label="View details"
        />
      </div>
      <Modal isOpen={isOpen} size="large" onClose={() => setIsOpen(false)}>
        {isLoading ? <PageLoader /> : <MovieDetails {...movie} />}
      </Modal>
    </>
  );
};

export default MovieCard;
