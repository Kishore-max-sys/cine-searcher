import { create } from "zustand";
import { persist } from "zustand/middleware";

const useViewHistoryStore = create(
  persist(
    set => ({
      viewHistory: [],
      focusMovie: "",
      addMovie: movie =>
        set(store => {
          if (
            store.viewHistory.some(
              clickedMovie => clickedMovie.imdbId === movie.imdbId
            )
          ) {
            return { focusMovie: movie.imdbId };
          }

          return {
            viewHistory: [movie, ...store.viewHistory],
            focusMovie: movie.imdbId,
          };
        }),
      changeFocusMovie: id => set({ focusMovie: id }),
    }),
    {
      name: "view-history",
    }
  )
);

export default useViewHistoryStore;
