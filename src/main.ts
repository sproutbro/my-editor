import { Store, App } from "./app"
import { redu } from "./reducer"
import { render } from "./render"

const initialState = redu(undefined, { type: "@@INIT" })
const store = new Store(initialState, redu)

const root = document.getElementById("app")!
const app = new App(root, render)

store.subscribe(app.update)

document.addEventListener("click", e => {
    if (!(e.target instanceof HTMLElement)) return

    const type = e.target.dataset.action
    const payload = e.target.dataset.payload

    store.dispatch({ type, payload })
})

document.addEventListener("change", e => {
    if (!(e.target instanceof HTMLSelectElement)) return

    const type = e.target.name
    const payload = e.target.value

    store.dispatch({ type, payload })
})

document.addEventListener("input", e => {
    if (!(e.target instanceof HTMLInputElement)) return

    const type = e.target.dataset.action
    const payload = e.target.dataset.payload

    store.dispatch({ type, payload })
})

function handlerURL(e: PointerEvent) {
    e.preventDefault();
    const url = (e.target as HTMLAnchorElement).href
    history.pushState({ id: url }, "", url)
}

window.addEventListener("popstate", () => {
})
