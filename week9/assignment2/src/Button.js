
import './App.css'
import './Calculator.css'
import React from "react";
 // create our Button component as a function component.
 const Button = (props) => {

    return(

        <button className="ButtonStyle" value={props.label} onClick={props.ClickHandle}> {props.label} </button>
    )
 }

 // Export our button component.
 export default Button;
