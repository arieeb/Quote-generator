import React,{useEffect,useState} from "react";
import "./Quote.css";

const Quote = ({counter}) => {
  const [quote,setQuote]=useState({
    content:"loading...",
    author:"",
    tags:[],
  });
  const generateQuote =async()=>{
    try{
      
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      
      setQuote({
        content: data.quote,
        author: data.author,
        
      });
      counter();
    }catch(error){
      console.error("Error fetching quote",error);
    }
    };
    useEffect(()=>{
      generateQuote();
    },[]);
    
  return (
    <div className="quote-wrapper">
      <div className="quote-card">
        <p className="quote-text">
         "{quote.content}"
        </p>

        <p className="quote-author">-{quote.author}</p>

       
        <div className="quote-actions">
          <button className="new-quote-btn" onClick={generateQuote}>
          🔄 New Quote
          </button>
          </div>
      </div>
    </div>
  );
};

export default Quote;