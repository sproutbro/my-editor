export function renderCount(state: any) {

    const s = state.count

    if (!s) throw new Error("EDITOR STATE UNDEFINED")

    const el = document.querySelector(".editor-page")

    if (!(el instanceof HTMLElement)) throw new Error("not found EDITOR element ")

    el.dataset.template = s.template

}