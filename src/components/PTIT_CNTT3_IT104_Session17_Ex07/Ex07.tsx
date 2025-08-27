import React,{useState} from 'react'

function Ex07() {
    const [city, setCity] = useState("");
      const cities = ["Hà Nội", "Đà Nẵng", "Hồ Chí Minh", "Huế", "Cần Thơ"];
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCity(e.target.value);
     }

  return (
    <div>
          <h2>Chọn thành phố: {city}</h2>
          <select name="city" id="city" onChange={handleChange}>
              {cities.map((c, index) => (
                  <option key={index} value={c}>{c}</option>
              ))}
          </select>
    </div>
  )
}

export default Ex07
