export function bineRedu(reducers: any) {
    return function rootReducer(state: any = {}, action: any) {
        const nextState: any = {}

        for (const key in reducers) {
            const reducer = reducers[key]

            nextState[key] = reducer(state[key], action)
        }

        return nextState
    }
}