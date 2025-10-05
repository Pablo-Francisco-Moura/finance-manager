import { create } from "zustand";

interface FilterState {
  toDate: string | null;
  fromDate: string | null;
  noTransactionTypes: string[];

  setDates: (from: string | null, to: string | null) => void;
  loadFilters: () => void;
  setNoTransactionTypes: (types: string[]) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  toDate: null,
  fromDate: null,
  noTransactionTypes: [],

  setDates: (from, to) => {
    set({ fromDate: from, toDate: to });
    localStorage.setItem("fromDate", from || "");
    localStorage.setItem("toDate", to || "");
  },

  loadFilters: () => {
    const from = localStorage.getItem("fromDate");
    const to = localStorage.getItem("toDate");
    const typesStr = localStorage.getItem("noTransactionTypes");
    let types: string[] = [];
    try {
      types = typesStr ? JSON.parse(typesStr) : [];
    } catch {
      types = [];
    }
    set({
      fromDate: from && from !== "" ? from : null,
      toDate: to && to !== "" ? to : null,
      noTransactionTypes: types,
    });
  },

  setNoTransactionTypes: (types) => {
    set({ noTransactionTypes: types });
    localStorage.setItem("noTransactionTypes", JSON.stringify(types));
  },
}));
