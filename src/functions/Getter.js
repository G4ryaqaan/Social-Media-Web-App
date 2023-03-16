import React, { useEffect, useState } from "react";
import Axios from "axios";

const Getter = () => {
    const [data, setData] = useState('nothing');

    const getData = async () => {
        const response = await Axios.get('http://localhost:8080/api/user')
        setData(response.data)
    }

    useEffect(() => {
        getData()
    }, [])
    return (
        <div>{data}</div>
    )
}

export default Getter;