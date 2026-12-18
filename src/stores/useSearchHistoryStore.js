import { create } from "zustand";
import { persist } from "zustand/middleware";

const useSearchHistoryStore = create(
  persist(set => ({
    searchHistory: [],
    addSearchText: text =>
      set(store => {
        [text, ...store.searchHistory];
      }),
  }))
);

export default useSearchHistoryStore;
