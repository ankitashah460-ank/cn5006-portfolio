import React from "react";
import "./App.css";
import { useState, useEffect } from 'react';
import Love from "./Love.png";
import Sad from "./sad.png";
import Like from "./like.png";

export default function EmojiCounter({pics}){
    const [pic, setPic] = useState(Love);
const [count, setCount] = useState(0);
//using useeffect
useEffect(() => {
 if (pics === "Love") {
 setPic(Love);
 } else if (pics === "Like") {
 setPic(Like);
 } else if (pics === "Sad") {
 setPic(Sad);
 }
}, [pic]);

const ClickHandle =() =>{
        setCount(count +1)
    }
    return(
        <div>
            <button onClick={ClickHandle}>
                {count}
            <img src={pic} alt="" />
        </button>
        </div>
    )
}

