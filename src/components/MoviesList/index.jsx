import { useState, useRef } from "react";

import moviesApi from "apis/movies";
import { Search } from "neetoicons";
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
    <div className="flex-col items-center">
      <Input
        className="neeto-ui-rounded m-14 border-[#ddd] bg-white"
        prefix={<Search className="neeto-ui-text-gray-50" />}
        onChange={handleChange}
      />
    </div>
  );
};

export default MoviesList;
