
type HandlerMap<S> = {
    [type: string]: (state: S, payload?: any) => S
}

type ActionFromHandlers<H> = {
    [K in keyof H]:
    H[K] extends (state: any, payload: infer P) => any
    ? undefined extends P
    ? { type: K }
    : { type: K; payload: P }
    : { type: K }
}[keyof H]

export function toRedu<S, H extends HandlerMap<S>>(
    initialState: S,
    handlers: H
) {
    type Action = ActionFromHandlers<H>

    return function reducer(
        state: S = initialState,
        action: Action
    ): S {
        const handler = handlers[action.type]

        if (!handler) return state

        return handler(
            state,
            "payload" in action ? action.payload : undefined
        )
    }
}