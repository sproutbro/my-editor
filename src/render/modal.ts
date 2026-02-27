
export function renderModal(state: any) {
    const modal = document.querySelector(".modal")

    if (state.modal.open) {
        modal?.classList.add("modal--open")
    } else {
        modal?.classList.remove("modal--open")
    }

}
