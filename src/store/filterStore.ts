import { create } from "zustand";
import { TypeOrderBy } from "@/types/dashoard";

interface FilterState {
  toDate: string | null;
  orderBy: TypeOrderBy | undefined;
  fromDate: string | null;
  noTransactionTypes: string[];

  setDates: (from: string | null, to: string | null) => void;
  setOrderBy: (
    order: TypeOrderBy | undefined,
    equalsIsUndefined?: boolean
  ) => void;
  loadFilters: () => void;
  setNoTransactionTypes: (types: string[]) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  toDate: null,
  orderBy: undefined,
  fromDate: null,
  noTransactionTypes: [],

  setDates: (from, to) => {
    set({ fromDate: from, toDate: to });
    localStorage.setItem("fromDate", from || "");
    localStorage.setItem("toDate", to || "");
  },

  setOrderBy: (order, equalsIsUndefined) => {
    set((state) => {
      if (equalsIsUndefined) {
        const isSame = JSON.stringify(state.orderBy) === JSON.stringify(order);
        const newOrder = isSame ? undefined : order;
        localStorage.setItem("orderBy", JSON.stringify(newOrder));
        return { orderBy: newOrder };
      } else {
        localStorage.setItem("orderBy", JSON.stringify(order));
        return { orderBy: order };
      }
    });
  },

  loadFilters: () => {
    const from = localStorage.getItem("fromDate");
    const to = localStorage.getItem("toDate");
    const noTypesStr = localStorage.getItem("noTransactionTypes");
    const orderByStr = localStorage.getItem("orderBy");
    let noTypes: string[] = [];
    let orderBy: TypeOrderBy | undefined = undefined;

    try {
      noTypes = noTypesStr ? JSON.parse(noTypesStr) : [];
    } catch {
      noTypes = [];
    }

    try {
      orderBy = orderByStr ? JSON.parse(orderByStr) : undefined;
    } catch {
      orderBy = undefined;
    }

    set({
      fromDate: from && from !== "" ? from : null,
      toDate: to && to !== "" ? to : null,
      noTransactionTypes: noTypes,
      orderBy,
    });
  },

  setNoTransactionTypes: (types) => {
    set({ noTransactionTypes: types });
    localStorage.setItem("noTransactionTypes", JSON.stringify(types));
  },
}));
