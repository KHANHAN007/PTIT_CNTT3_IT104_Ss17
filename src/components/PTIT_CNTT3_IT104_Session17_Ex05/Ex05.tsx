import React, { useState } from "react";

function Ex05() {
    const [ inputValue, setInputValue ] = useState("");
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setInputValue(e.target.value);
    }
  return (
      <div>
          <input type="text" value={inputValue} onChange={handleChange} name="inputValue" placeholder="Nhập gì đó..." />
          <h2>{inputValue}</h2>
    </div>
  );
}

export default Ex05;
