import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./componenets/Card";
const App = () => {
  const [UserData, setUserData] = useState([]);
  const [Index, setIndex] = useState(1)
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${Index}&limit=30`,
    );
    setUserData(response.data);
  };
  useEffect(() => {
    getData();
  }, [Index]);
  let printUserData = (
    <h3 className="text-gray-500 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading........</h3>
  );
  if (UserData.length > 0) {
    printUserData = UserData.map((elem, idx) => {
      return (
        <div key={idx}>
          <Card elem={elem}/>
        </div>
      );
    });
  }
  return (
    <div className="bg-black h-screen text-white p-5 overflow-auto ">

      <div className="flex flex-wrap gap-5 mt-5">{printUserData}</div>
      <div className="flex items-center gap-10 justify-center mt-10 ">
        <button style={{opacity:Index==1?0.5:1}}  onClick={()=>{if(Index>0){setIndex(Index-1); setUserData([])}}} className="bg-amber-400 text-black cursor-pointer rounded px-5 py-3 active:scale-95">Prev</button>
        <h4>Page {Index}</h4>
        <button  onClick={()=>{setIndex(Index+1); setUserData([])}} className="bg-amber-400 text-black rounded px-5 py-3 cursor-pointer active:scale-95">Next</button>
      </div>
    </div>
  );
};

export default App;
