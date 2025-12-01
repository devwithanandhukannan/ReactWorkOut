import useCustomCounter from "./study_customHook"
const Study = () => {
    const {counter, increment, decrement}=useCustomCounter()
    return(
        <>
        <h1>{counter}</h1>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        </>
    )
}

export default Study