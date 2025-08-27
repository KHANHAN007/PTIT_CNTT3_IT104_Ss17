import React, { useState } from 'react'

function Ex01() {
    const [name, ] = useState("Đặng Khánh An");
  return (
    <div>
      <h2>Tên của tôi là: {name}</h2>
    </div>
  )
}

export default Ex01
