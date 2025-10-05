import { create } from "zustand";

interface FilterState {
  fromDate: string | null;
  toDate: string | null;
  transactionTypes: string[];

  setDates: (from: string | null, to: string | null) => void;
  setTransactionTypes: (types: string[]) => void;
  loadFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  fromDate: null,
  toDate: null,
  transactionTypes: [],
  setDates: (from, to) => {
    set({ fromDate: from, toDate: to });
    localStorage.setItem("fromDate", from || "");
    localStorage.setItem("toDate", to || "");
  },
  setTransactionTypes: (types) => {
    set({ transactionTypes: types });
    localStorage.setItem("transactionTypes", JSON.stringify(types));
  },
  loadFilters: () => {
    const from = localStorage.getItem("fromDate");
    const to = localStorage.getItem("toDate");
    const typesStr = localStorage.getItem("transactionTypes");
    let types: string[] = [];
    try {
      types = typesStr ? JSON.parse(typesStr) : [];
    } catch {
      types = [];
    }
    set({
      fromDate: from && from !== "" ? from : null,
      toDate: to && to !== "" ? to : null,
      transactionTypes: types,
    });
  },
}));
