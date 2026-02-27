export function toDom(n: VNode): Node {

    if (n.type === "text") {
        return document.createTextNode(n.text || "")
    }

    const el = document.createElement(n.tag)

    if (n.props) {
        for (const [k, v] of Object.entries(n.props)) {
            el.setAttribute(k, v)
        }
    }

    if (n.children) {
        for (const child of n.children) {
            el.appendChild(toDom(child))
        }
    }

    return el
}
