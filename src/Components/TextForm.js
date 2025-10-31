import React, { useState } from 'react'

export default function TextForm(props) {
    const handleUpClick=()=>{
        // console.log("Uppercase was clicked"+ text);
        let newText=text.toUpperCase();
       // setText("You have clicked on handleUpClick")
       setText(newText);
    }
    const handleLoClick=()=>{
        // console.log("Uppercase was clicked"+ text);
        let newText=text.toLowerCase();
       // setText("You have clicked on handleUpClick")
       setText(newText);
    }
    const handleClearClick=()=>{
        // console.log("Uppercase was clicked"+ text);
        let newText=' ';
       // setText("You have clicked on handleUpClick")
       setText(newText);
    }
   
    const handleOnChange=(event)=>{
        console.log("On Change");
        setText(event.target.value);
    }
    const handleCopy=()=>{
      console.log("I am Copy");
      var text=document.getElementById("mybox");
      text.select();
      //text.setSelectionRange(0,9999);
      navigator.clipboard.writeText(text.value);
    }
    const handleExtraSpaces=()=>{
      let newText=text.split(/[ ]+/);
      setText(newText.join(" "))
    }
    const [text,setText]=useState('Enter text here');
  return (
    <>
    <div>
        <h1>{props.heading}</h1>
<div className="mb-3">
  <textarea className="form-control" id="mybox" value={text} onChange={handleOnChange} rows="10"></textarea>
</div>
<button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
<button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to Lowercase</button>
<button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear</button>
<button className="btn btn-primary mx-2" onClick={handleCopy}>Copy Text</button>
<button className="btn btn-primary mx-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button>

    </div>
    <div className="container">
      <h2>Your Text Summmary</h2>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008*text.split(" ").length}</p>
      <h2>Preview</h2>
      <p>{text}</p>
    </div>
    </>
  )
}

