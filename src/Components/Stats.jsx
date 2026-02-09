import React ,{useState} from "react";
import "./Stats.css";


const Stats = ({count}) => {
 
  return (
    <div className="stats-card">
        <div className="stats-icon">✨</div>
        <p className="stats-label">Quotes Generated</p>
        <h2 className="stats-value">{count}</h2>
      
    </div>
  );
};

export default Stats;