import { renderCount } from "./count";
import { renderModal } from "./modal";
import { renderMenu } from "./menu";

export function render(root: HTMLElement, state: any) {
    renderCount(state)
    renderModal(state)
    renderMenu(state)
}