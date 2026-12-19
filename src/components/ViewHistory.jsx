import classNames from "classnames";
import { Typography } from "neetoui";
import useViewHistoryStore from "stores/useViewHistoryStore";
import { shallow } from "zustand/shallow";

const ViewHistory = () => {
  const { viewHistory, focusMovie, changeFocusMovie } = useViewHistoryStore(
    store => ({
      viewHistory: store.viewHistory,
      focusMovie: store.focusMovie,
      changeFocusMovie: store.changeFocusMovie,
    }),
    shallow
  );

  return (
    <div className="mr-4 mt-10 flex w-4/12 flex-col gap-8 border-l-2 border-gray-200 pl-5">
      <Typography className="font-inter font-bold" style="h4">
        View history
      </Typography>
      <div
        className="hide-scrollbar flex flex-col items-center gap-1 overflow-y-auto"
        style={{ maxHeight: "680px" }}
      >
        {viewHistory.map(movie => (
          <button
            key={movie.imdbId}
            type="button"
            className={classNames(
              "neeto-ui-rounded-lg w-full break-normal py-2 text-center font-inter text-sm font-medium",
              {
                "bg-blue-700 text-white": movie.imdbId === focusMovie,
                "bg-indigo-100 text-black": movie.imdbId !== focusMovie,
              }
            )}
            onClick={() => changeFocusMovie(movie.imdbId)}
          >
            {movie.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ViewHistory;
