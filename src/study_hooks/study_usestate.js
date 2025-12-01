import { useState } from "react"

const Studyusestate = () => {
    const [car, setCar] = useState({
        year:2003,
        color:'red',
        drive:'real wheel',
        car:'ferrari'
    })
    return(
        <>
            <h1>its a {car.year} {car.color} {car.car} car. it is {car.drive} wheel drive a also </h1>
            <button onClick={()=>{
                setCar((prev)=>{
                    return {
                        ...prev,car:'lambo'
                    }
                })
            }}>change</button>
        </>
    )
}

export default Studyusestate