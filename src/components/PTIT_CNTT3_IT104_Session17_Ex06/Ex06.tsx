import React from 'react'

function Ex06() {
    const [inputValue, setInputValue] = React.useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    }
  return (
    <div>
      <input type="text" value={inputValue} onChange={handleChange} name="inputValue" placeholder="Nhập gì đó..." />
      <h2>{inputValue.length}</h2>
    </div>
  )
}

export default Ex06
