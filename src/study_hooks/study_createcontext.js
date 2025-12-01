import { createContext, useMemo, useState } from "react"
import Home from "./usecontext_childcomponent/home";
export const  Mycontext = createContext();

const Studycontext = () =>{
    const [phonenumber,setPhonenumber]=useState(9446747144)
    console.log('alerted');
    
    return (
        <>
        <Mycontext.Provider value={{phonenumber,setPhonenumber}}>
            <Home/>
        </Mycontext.Provider>
        </>
    )
}
export default Studycontext