import { toRedu } from "../core"

export const modalRedu = toRedu(
    { open: false },
    {
        OPEN: () => {
            return { open: true }
        },
        CLOSE: () => {
            return { open: false }
        }
    }
)