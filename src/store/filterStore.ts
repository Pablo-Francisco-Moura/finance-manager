import { create } from "zustand";

interface FilterState {
  fromDate: string | null;
  toDate: string | null;
  setDates: (from: string | null, to: string | null) => void;
  loadDates: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  fromDate: null,
  toDate: null,
  setDates: (from, to) => {
    set({ fromDate: from, toDate: to });
    localStorage.setItem("fromDate", from || "");
    localStorage.setItem("toDate", to || "");
  },
  loadDates: () => {
    const from = localStorage.getItem("fromDate");
    const to = localStorage.getItem("toDate");
    set({
      fromDate: from && from !== "" ? from : null,
      toDate: to && to !== "" ? to : null,
    });
  },
}));
