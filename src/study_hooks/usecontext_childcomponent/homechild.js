import { useContext, useState } from "react";
import { Mycontext } from "../study_createcontext";

const Homechild = () => {
    const data = useContext(Mycontext);
    
    const [counter, setCounter] = useState(0);

    return (
        <>
            <h1>Home child</h1>
            <p>Phone number: {data.phonenumber}</p>
            <input
                value={data.phonenumber}
                onChange={(e) => data.setPhonenumber(e.target.value)}
            />
            <h3>{counter}</h3>
            <button onClick={() => setCounter(prev => prev + 1)}>+</button>
        </>
    );
};

export default Homechild;
