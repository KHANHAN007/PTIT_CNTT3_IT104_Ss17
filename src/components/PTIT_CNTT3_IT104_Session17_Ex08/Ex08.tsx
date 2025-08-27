import React from 'react'

function Ex08() {
    const [selectedItem, setSelectedItem] = React.useState<string[]>([]);
    const items = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const isChecked = e.target.checked;

        setSelectedItem(prev => {
            if (isChecked) {
                return prev ? [...prev, value] : [value];
            } else {
                return prev ? prev.filter(item => item !== value) : [];
            }
        });
    }
  return (
      <div>
      {items.map(item => (
          <div key={item}>
              <input
                  type="checkbox"
                  value={item}
                  checked={selectedItem.includes(item)}
                  onChange={handleChange}
              />
              {item}
          </div>
      ))}
          <h2>Đã chọn: {JSON.stringify(selectedItem)} </h2>
    </div>
  )
}

export default Ex08
