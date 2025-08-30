import React,{useState} from 'react'

export const ColorPicker = () => {
  const [color,setColor] =useState('#FFFFFF')
  
  function handleColorChange(event){
    setColor(event.target.value);

  }
  return (
    <div className='clr-picker-container'>
      <h1>Color picker</h1>
      <div classname='clr-display' style={{backgroundColor:color}}>
       <p>selected color :{color}</p>
      </div>
      <label>Select a color:</label>
      <input type='color' value={color} onChange={handleColorChange}/>
    </div>
  )
}
