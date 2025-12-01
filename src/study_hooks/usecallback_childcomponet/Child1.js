import { memo } from "react";

const Child = () => {
    console.log('this log from the child');
    
    return(
        <>
            <h1>child</h1>
        </>
    )
}
export default memo(Child);