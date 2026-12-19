import React, { useEffect, useState } from 'react'
import { baseClass } from './helpers/htmlClasses'
import { DATA_STRING } from './helpers/consts';
export default function App() {
  const [data, setData] = useState([]);

  async function getData(){
    try {
      const res = await fetch(DATA_STRING);    
      const data = await res.json();
      setData(() => data);
      return true;
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if (getData())
    {
      console.log("Data acquired.");
    }
  }, [])
  return (
    <div className={baseClass}>
       Hey
    </div>
  )
}
