import { useState, useRef } from "react";

import moviesApi from "apis/movies";
import { Input } from "neetoui";

const MoviesList = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const timerRef = useRef(null);

  const moviesParams = { s: searchTerm };

  const handleChange = e => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSearchTerm(e.target.value), 350);
  };

  const fetchMovies = async () => {
    const { Search: movies = [] } = await moviesApi.fetch(moviesParams);
    console.log(movies);
  };

  fetchMovies();

  return (
    <div>
      <Input className="m-14" onChange={handleChange} />
    </div>
  );
};

export default MoviesList;
