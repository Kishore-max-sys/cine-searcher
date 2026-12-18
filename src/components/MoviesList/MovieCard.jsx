import { useState } from "react";

import moviesApi from "apis/movies";
import { Button, Typography, Modal } from "neetoui";

import MovieDetails from "./MovieDetails";

const MovieCard = ({ poster, title, type, year, imdbId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [movie, setMovie] = useState({});
  const typePascalCase = type.charAt(0).toUpperCase() + type.slice(1);
  const handleClick = async () => {
    const params = {
      s: "",
      i: imdbId,
    };
    try {
      const response = await moviesApi.fetch(params);
      setMovie(response);
      setIsOpen(true);
    } catch (error) {
      console.log(error);
    }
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
        {isOpen && <MovieDetails {...movie} />}
      </Modal>
    </>
  );
};

export default MovieCard;
