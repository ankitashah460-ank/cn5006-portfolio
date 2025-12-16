import React from "react";
import "./App.css";
import { useState } from 'react';

//using usestate

export default function Hook_ControlledButtonState(){
    const [count, setCount] = useState(0);
    const ClickHandle =() =>{
        setCount(count +1)
    }
    return(
        <div className="App-header">
        <h1>Clicks Counts are {count}</h1>
        <form>
            <button type="button" onClick={ClickHandle}>
                Click me {count}
            </button>
        </form>
        </div>
    )
}