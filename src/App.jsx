import { useEffect, useRef, useState } from "react";
import cities from "./cities.json";
import Input from "./main";
import './index.css'

function App() {
  const [inputValue, setInputValue] = useState("");
  const [filterCitis, setFilterCities] = useState([]);
  const [showCity, setShowCity] = useState(false);
  const [seggestion, setSeggestion] = useState("");
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);
  const ghostsuffix =
    seggestion && seggestion.startsWith(inputValue)
      ? seggestion.slice(inputValue.length)
      : "";
  const careAtEnd =
    inputRef.current &&
    inputRef.current.selectionStart === inputValue.length &&
    inputRef.current.selectionEnd === inputValue.length;
  const showGhost =
    focused && inputValue !== "" && ghostsuffix !== "" && careAtEnd;
  function keyDownHandler(e) {
    if (!showGhost) return;
    if (e.key === "Enter" || e.key === "Tab" || e.key === "ArrowRight") {
      e.preventDefault();
      setInputValue(seggestion);
      setShowCity(false);
      requestAnimationFrame(() => {
        const len = seggestion.length;
        inputRef.current?.setSelectionRange(len, len);
      });
    }
  }
  function calcDistance(a, b) {
    const lenA = a.length;
    const lenB = b.length;
    let prev = new Array(lenB + 1);

    for (let col = 0; col <= lenB; col++) prev[col] = col;

    for (let row = 1; row <= lenA; row++) {
      let curr = new Array(lenB + 1);
      curr[0] = row;
      for (let col = 1; col <= lenB; col++) {
        const cost = a[row - 1] === b[col - 1] ? 0 : 1;
        curr[col] = Math.min(
          prev[col] + 1,
          curr[col - 1] + 1,
          prev[col - 1] + cost
        );
      }
      prev = curr;
    }
    return prev[lenB];
  }
  useEffect(() => {
    const matchCities = cities.filter((city) => city.includes(inputValue));
    setFilterCities(matchCities);

    inputValue === "" || matchCities.length === 0
      ? setShowCity(false)
      : setShowCity(true);
    if (inputValue === "") {
      setShowCity(false);
      setSeggestion("");
      return;
    }

    const startsWithCities = cities.filter((city) =>
      city.startsWith(inputValue)
    );
    if (startsWithCities.length > 0) {
      setSeggestion(startsWithCities[0]);
    } else {
      let closestCity = "";
      let minDistance = Infinity;
      cities.forEach((city) => {
        const distance = calcDistance(inputValue, city);
        if (distance < minDistance) {
          minDistance = distance;
          closestCity = city;
        }
      });
      setSeggestion(closestCity);
   
    }
    setShowCity(true);
  }, [inputValue]);
  const handleChange = () => {
    const value = event.target.value;
    setInputValue(value);
    console.log(value);
  };
  const visible = showCity && inputValue !== "" && filterCitis.length > 0;
  const showTop10 = filterCitis.slice(0, 30);

  return (
    <>
      <div style={{ position: "relative", display: "inline-block" }}>
        {showGhost && (
          <div className="ghostLayer inputBase"
          >
            {inputValue}
            <span style={{ color: "#bbb" }}>{ghostsuffix}</span>
          </div>
        )}
        <Input
          handleChange={handleChange}
          hint="City name:"
          value={inputValue}
          onKeydown={keyDownHandler}
          onFocus={() => setFocused(true)}
          onBlur={()=>setFocused(false)}
          inputRef={inputRef}
          
        />
        <div>
          {visible && (
            <div className="suggestions">
            <ul className="suggestion-list">
              {showTop10.map((city, index) => (
                <li 
                  key={index}
                  onClick={() => {
                    setInputValue(city);
                    setShowCity(false);
                  }}
                >
                  {city}
                </li>
              ))}
            </ul>
            </div>
          )}
          {/* {<p>{seggestion}</p>} */}
        </div>
      </div>
    </>
  );
}

export default App;
