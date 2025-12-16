import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import FacebookEmojiCounter from './Facebookemoji'
import reportWebVitals from './reportWebVitals';
import Togglemode from './TogglemodeComponent';

const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.Fragment>
 <FacebookEmojiCounter type= "like"/>
 < FacebookEmojiCounter type= "Love"/>
 < Togglemode/>
 </React.Fragment>
  );
 
 //<Hook_ControlledButtonState/>//
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
//reportWebVitals();
//serviceWorker.unregister();
