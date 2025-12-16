import {useState} from "react";
import './App.css'
import './Calculator.css'
import Button from "./Button.js";
import Ankita from "./Ankita.jpg";

function KeyPadComponent(){
    const [text, setText ] = useState("")
    const [showimage, setShowImage] = useState(false);


    const ClickHandle = (e) => {
        const btn = e.target.value;

        // clear Button
        if (btn ==="C") {
            setText("");
            setShowImage(false);   
        }

        // Equal Button
        else if  (btn ==="=") {
        try {
         setText(eval(text).toString());
        } catch {
            setText("Error");
        }
            
        }

        // Task 2 show image button
        else if (btn === "SHOW") {
          setShowImage(true);
        }
        
      
    // Task 3 Square Button
       else if ( btn ==="^2") {
        if (!isNaN(Number(text))){
            setText((Number(text) ** 2).toString());
        } else {
            setText("Enter number");
        }
       }

       // Defualt input
       else {
        setText(text + btn);
       }

    };

        return (
            <div className="Calculator">
                <div className="screen-row">
                <input type="text" readOnly value= {text} />
                </div>
                
               
               <div >
                <Button label="(" ClickHandle={ClickHandle} />
                <Button label="CE" ClickHandle={ClickHandle} />
                <Button label=")" ClickHandle={ClickHandle}/>
                <Button label="C" ClickHandle={ClickHandle}/> 
                </div>

                <div >
                <Button label="1"  ClickHandle={ClickHandle}/>
                <Button label="2" ClickHandle={ClickHandle}/>
                <Button label="3" ClickHandle={ClickHandle}/>
                <Button label="+" ClickHandle={ClickHandle}/>
                </div>
                <div >
                <Button label="4" ClickHandle={ClickHandle}/>
                <Button label="5" ClickHandle={ClickHandle}/>
                <Button label="6" ClickHandle={ClickHandle}/>
                <Button label="-" ClickHandle={ClickHandle}/>
                </div>
                <div >
                <Button label="7" ClickHandle={ClickHandle}/>
                <Button label="8" ClickHandle={ClickHandle}/>
                <Button label="9" ClickHandle={ClickHandle}/>
                <Button label="*" ClickHandle={ClickHandle}/>
                </div>
                <div >
                <Button label="." ClickHandle={ClickHandle}/>
                <Button label="0" ClickHandle={ClickHandle}/>
                <Button label="=" ClickHandle={ClickHandle}/>
                <Button label="/" ClickHandle={ClickHandle}/>
                </div>
                <div>
                <Button label="SHOW" ClickHandle={ClickHandle} />
                <Button label="^2" ClickHandle={ClickHandle} />
            </div>
 
            {/* SHOW IMAGE */}
            {showimage && (
                <img
                    src={Ankita}
                    alt="Ankita"
                    style={{
                        width: "150px",
                        marginTop: "10px",
                        borderRadius: "10px"
                    }}
                />
            )}
        </div>
    );
}
 
export default KeyPadComponent;
                
           