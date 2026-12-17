import axios from "axios";

const fetch = async params => {
  try {
    return await axios.get("/", { params });
  } catch (error) {
    throw new Error(error);
  }
};

const moviesApi = { fetch };

export default moviesApi;
