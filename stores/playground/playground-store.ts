"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { STORE_PERSIST_KEYS } from "@/stores/shared/persist-keys"
import { safePersistStorage } from "@/stores/shared/persist-storage"

export type TPlaygroundTheme = "light" | "dark"

interface IPlaygroundState {
  /** Null until the student picks one; the editor then follows the site theme. */
  theme: TPlaygroundTheme | null
  setTheme: (theme: TPlaygroundTheme) => void
}

/** Shared by every practice editor, so switching one switches them all. */
export const usePlaygroundStore = create<IPlaygroundState>()(
  persist(
    (set) => ({
      theme: null,
      setTheme: (theme) => set({ theme }),
    }),
    { name: STORE_PERSIST_KEYS.playground, storage: safePersistStorage }
  )
)
