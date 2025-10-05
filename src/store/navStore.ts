import { create } from "zustand";

interface NavState {
  subRoute: string;
  setSubRoute: (nav: string) => void;
  loadSubRoute: () => void;
}

export const useNavStore = create<NavState>((set) => ({
  subRoute: "",
  setSubRoute: (nav) => {
    set({ subRoute: nav });
    localStorage.setItem("subRoute", nav);
  },
  loadSubRoute: () => {
    const nav = localStorage.getItem("subRoute") || "";
    set({ subRoute: nav });
  },
}));
