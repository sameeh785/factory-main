import { create } from "zustand"


interface ISelectedShowState {
    selectedShow: null
    setSelectedShow: (show : null) => void
}

export const useSelectedShowStore = create<ISelectedShowState>((set) => ({
    selectedShow: null,
    setSelectedShow: (show) => set({ selectedShow: show }),
}))