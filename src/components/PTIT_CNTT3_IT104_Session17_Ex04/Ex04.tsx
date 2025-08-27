import React, { useState } from "react";

function Ex04() {
  const [isVisible, setIsVisible] = useState(true);
  const toggleTitle = () => {
    setIsVisible(!isVisible);
  };
  return (
    <div>
      <button onClick={toggleTitle}>
        {isVisible ? "Ẩn tiêu đề" : "Hiện tiêu đề"}
      </button>

      {isVisible && <h2>Chào mừng bạn đến với React!</h2>}
    </div>
  );
}

export default Ex04;
