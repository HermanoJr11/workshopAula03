import React, { useEffect, useState } from "react";

export const Cards = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function consumoAPI() {
      const res = await fetch("https://valorant-api.com/v1/agents");
      const data = await res.json();
      setData(data.data);
      console.log(data.data);
    }
    consumoAPI();
  }, []);

  return (
    <div className="div1">
      {data.map((agente) => {
        if (agente.role?.displayName === "Duelist") {
          return (
            <div className="div2" key={agente.uuid}>
              <img src={agente.displayIcon} alt={agente.displayName} />
              <h2>{agente.displayName}</h2>
              <p>{agente.description}</p>
            </div>
          );
        }
      })}
    </div>
  );
};
