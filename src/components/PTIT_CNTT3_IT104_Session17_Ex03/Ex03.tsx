import { useState } from "react";

function Ex03() {
  const [color, setColor] = useState("red");

  return (
    <div>
          <h1 style={{ color }}>Tiêu đề văn bản</h1>
          <button onClick={()=>setColor(color==="red"?"black":"red")} style={{padding: "10px 12px", fontSize: "16px"}}>Đổi màu văn bản</button>
    </div>
  );
}

export default Ex03;
