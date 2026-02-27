export function toNode(e: HTMLElement): VNode {

    function walk(node: Node): VNode | null {

        // 1️⃣ Text Node 처리
        if (node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent?.trim()
            if (!text) return null
            return {
                type: "text",
                text,
            }
        }

        // 2️⃣ Element 처리
        if (node instanceof HTMLElement) {
            const props: Record<string, string> = {}

            Array.from(node.attributes).forEach(attr => {
                props[attr.name] = attr.value
            })

            const children: VNode[] = []

            node.childNodes.forEach(child => {
                const v = walk(child)
                if (v) children.push(v)
            })

            return {
                type: "element",
                tag: node.tagName.toLowerCase(),
                props,
                children,
            }
        }

        return null
    }

    return walk(e)!
}

export function findById(node: VNode, id: string): VNode | null {

    if (node.type === "element") {

        if (node.props.id === id) {
            return node
        }

        for (const child of node.children) {
            const found = findById(child, id)
            if (found) return found
        }
    }

    return null
}