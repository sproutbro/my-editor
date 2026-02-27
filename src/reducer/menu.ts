import { toRedu } from "../core"

type AppSate = {
    currentPage: PageType
    theme: ThemeType
}

type PageType = "home" | "login" | "editor"
type ThemeType = "dark" | "light"

const state: AppSate = {
    currentPage: "home",
    theme: "dark"
}

export const menuRedu = toRedu(
    state,
    {
        SET_MENU: (state, payload: PageType) => {
            state.currentPage = payload
            return state
        },

        TOGGLE_THEME: (state) => {
            state.theme = state.theme === "light" ?
                "dark" : "light"
            return state
        }
    })