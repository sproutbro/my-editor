export function renderMenu(state: any) {



    const ui = state.menu
    if (!ui) throw new Error("UI STATE UNDEFINED")

    const body = document.body
    const main = body.querySelector("main")
    if (!main) throw new Error("not found MAIN element ")

    document.body.dataset.theme = ui.theme

    main.dataset.page = ui.currentPage

}