import { bineRedu } from "../core";
import { countRedu } from "./count";
import { menuRedu } from "./menu";
import { modalRedu } from "./modal";

export const redu = bineRedu({
    menu: menuRedu,
    count: countRedu,
    modal: modalRedu
})