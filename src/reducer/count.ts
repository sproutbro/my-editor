import { toRedu } from "../core";

type TemplateType = "hero" | "card"

type EditorState = {
    template: TemplateType
    panel?: boolean
    count: number
}

const state: EditorState = {
    template: "hero",
    panel: true,
    count: 0
}

export const countRedu = toRedu(
    state,
    {
        INC: (state) => {
            state.count + 1
            return state
        },

        RESET: (state) => {
            state.count = 0
            return state
        },

        SET_TEMPLATE: (state, payload) => {
            state.template = payload
            return state
        }
    }
)