type VNode =
    | {
        type: "element"
        tag: string
        props: Record<string, string>
        children: VNode[]
    }
    | {
        type: "text"
        text: string
    }

type Subscriber<Listener> = (listener) => boolean

type Listener<S> = (state: S) => void

type Reducer<S, A> = (state: S, action: A) => S
