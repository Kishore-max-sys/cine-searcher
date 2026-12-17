import axios from "axios";
import camelcaseKeys from "camelcase-keys";
import { serializeKeysToSnakeCase } from "neetocist";
import { Toastr } from "neetoui";
import { evolve } from "ramda";

const setUpHeaders = () => {
  axios.defaults.headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
};

const shouldShowToastr = response =>
  typeof response === "object" && response?.noticeCode;

const showSuccessToastr = response => {
  if (shouldShowToastr(response.data)) Toastr.success(response.data);
};

const showErrorToastr = error => {
  if (error.message === "Network error") {
    Toastr.error("No internet connection");
  } else if (error.response?.status !== 404) {
    Toastr.error(error);
  }
};

const transformResponseKeysToCamelCase = response => {
  if (response.data) {
    response.data = camelcaseKeys(response.data, {
      deep: true,
    });
  }
};

const responseInterceptors = () => {
  axios.interceptors.response.use(
    response => {
      transformResponseKeysToCamelCase(response);
      showSuccessToastr(response);

      return response.data;
    },
    error => {
      showErrorToastr(error);

      return Promise.reject(error);
    }
  );
};

const requestInterceptors = () => {
  axios.interceptors.request.use(
    evolve({ data: serializeKeysToSnakeCase, params: serializeKeysToSnakeCase })
  );
};

const initializeAxios = () => {
  axios.defaults.baseURL = "http://www.omdbapi.com/";
  axios.defaults.params = {
    s: "doraemon",
    apikey: process.env.REACT_APP_OMDB_API_KEY,
  };
  setUpHeaders();
  requestInterceptors();
  responseInterceptors();
};

export default initializeAxios;
