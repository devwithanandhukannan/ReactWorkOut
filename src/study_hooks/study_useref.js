import { useEffect, useRef, useState } from "react"

const Studyuseref = () =>{
    const [counter, setCounter] = useState(0)
    const value = useRef(0)
    const inputbox = useRef()


    useEffect(()=>{
        value.current = value.current+1
    })
    function changeColor(){
        inputbox.current.style.background= 'red'
    }
    return (
        <>  
            <h1>the counter value is {counter}</h1>
            <button onClick={()=>{setCounter((prev)=>{ return prev+1})}}>+</button>
            <h1>value is {value.current}</h1>
            <button onClick={()=>{
                value.current = value.current+5
            }}>increase value</button>  {/* this button not run because the useref cannot trigger render when it change. but here the state change the rerender happened in the useEffect at that time the useref value updated else it cannot update */}
           
            {/* Direct Dom access */}
            <br></br>
            <input ref={inputbox}></input>
            <button onClick={changeColor}>click this btn to change the background color of input box</button>
                {/* 🎯 Two types of UI updates
                1️⃣ React updates (require re-render)

                useState → UI changes because React re-renders

                JSX updates only on React render

                2️⃣ Direct DOM updates (do NOT require re-render)

                Using ref.current

                Using element.style

                Using element.classList

                Using element.innerHTML

                These changes happen directly in the browser, bypassing React. */}
        </>
    )
}

export default Studyuseref