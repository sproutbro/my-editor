type Render = (root: HTMLElement, state: any) => void

export class App {
    private root: HTMLElement
    private render: Render

    constructor(root: HTMLElement, render: Render) {
        this.root = root
        this.render = render
    }

    update = async (state: any) => {
        this.render(this.root, state)
    }
}
