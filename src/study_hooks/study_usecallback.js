import { useCallback, useState } from "react";
import Child from "./usecallback_childcomponet/Child1";
const Studyusecallback = () => {
    const [counter, setCounter] = useState(0)

    const cal = useCallback(()=>{
        return 1
    })
    return (
        <>
        <Child cal={cal}/>
        <h1>counter value {counter}</h1>
        <button onClick={()=>{
            setCounter((prev)=>{
                return prev+1
            })
        }}>++</button>
        </>
    )
}
export default Studyusecallback;