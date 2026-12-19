import { create } from "zustand";

export const useStore = create((set) => ({
  isOpenHamburgerMenu: false,
  closeHambugerMenu: () => set({ isOpenHamburgerMenu: false }),
  openHamburgerMenu: () => set({ isOpenHamburgerMenu: true }),
}));
