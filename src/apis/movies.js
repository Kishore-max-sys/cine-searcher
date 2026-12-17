import axios from "axios";

const fetch = async params => await axios.get("/", { params });

const moviesApi = { fetch };

export default moviesApi;
