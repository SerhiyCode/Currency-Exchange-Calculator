import React, { useState, useEffect } from "react";
import "./index.css";

const API_URL = "https://api.frankfurter.app"; 

function App() {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState("EVR"); 
  const [toCurrency, setToCurrency] = useState("USD");  
  const [amount, setAmount]  = useState(1);  
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [error, setError] = useState(null); 
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=> { 
 async function getCurrencies () {

     try {   
     const res = await fetch(`${API_URL}/latest`); 
     const data = await res.json();        

    setCurrencies(Object.keys(data.rates));
  } catch {
    setError("Не вдалося отримати валюти");
  } 
} 



  getCurrencies();
 },[]);

 async function handelConvert() {  
if(!amount || amount <= 0) {
  setError("Сума має бути більшою за нуль"); 
  return;
}
    setError(null);
    setIsLoading(true);
    try { 
     const res = await fetch(`${API_URL}/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`);
     const data = await res.json(); 
     console.log(data); 
    setConvertedAmount(data.rates[toCurrency]); 
   } catch {
    setError("Не вдалося отримати валюти");
   } finally {
    setIsLoading(false);
    
  } 
 } 
 
  return (
    <div className="app">
      <h1>Калькулятор обміну валют</h1>

      <div className="converter-container">
        <p className="error">{error}</p>

        <div className="input-group">
          <input value={amount} onChange={e => setAmount(e.target.value)} type="number" placeholder="Amount" className="input-field" />
          <select onChange={(e)=> setFromCurrency(e.target.value)}  className="dropdown"> 
            {currencies.map(item => <option key={item} value={item}>{item}</option>)}
            
          </select>
          <span className="arrow">→</span>
          <select onChange={(e)=> setToCurrency(e.target.value)} className="dropdown">
          {currencies.map(item => <option key={item} value={item}>{item}</option>)}
            <option></option>
          </select>
        </div>
        <button className="convert-button"  onClick={handelConvert} >Kонвертувати</button> 
          {isLoading && <p className="loading">Перетворення...</p>}
          {convertedAmount !== null && !isLoading && <p className="result">{amount} {fromCurrency}=  {convertedAmount.toFixed(2)}</p>
}
      </div>
    </div>
  );
}

export default App;
