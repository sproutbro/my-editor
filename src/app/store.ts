export class Store<S, A> {

    private state: S
    private reducer: Reducer<S, A>
    private listeners = new Set<Listener<S>>()

    constructor(
        state: S,
        reducer: Reducer<S, A>
    ) {
        this.state = state
        this.reducer = reducer
    }

    get() {
        return this.state
    }

    dispatch(action: A) {
        const prev = this.state
        const next = this.reducer(prev, action)

        if (prev === next) return

        this.state = next

        this.listeners.forEach(l => l(next))
    }

    subscribe(listener: (prev: S) => void) {
        this.listeners.add(listener)
        return () => this.listeners.delete(listener)
    }
}