import { stringify } from "qs";

const buildUrl = (route, queryParams) => {
  const encodedQueryParams = stringify(queryParams);

  return `${route}?${encodedQueryParams}`;
};

export default buildUrl;
