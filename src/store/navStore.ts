import { create } from "zustand";

interface NavState {
  subRoute: string;
  setSubRoute: (nav: string) => void;
  loadSubRoute: () => void;
}

const getInitialSubRoute = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("subRoute") || "";
  }
  return "";
};

export const useNavStore = create<NavState>((set) => ({
  subRoute: getInitialSubRoute(),
  setSubRoute: (nav) => {
    set({ subRoute: nav });
    localStorage.setItem("subRoute", nav);
  },
  loadSubRoute: () => {
    const nav = localStorage.getItem("subRoute") || "";
    set({ subRoute: nav });
  },
}));
