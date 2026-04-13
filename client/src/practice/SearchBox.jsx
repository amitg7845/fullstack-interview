import { useRef } from "react";

function SearchBox() {
  const inputRef = useRef(null); // Create ref

  const handleClear = () => {
    inputRef.current.value = ""; // ✅ Direct DOM access
    inputRef.current.focus(); // ✅ Focus input
  };

  const handleSearch = () => {
    const value = inputRef.current.value; // ✅ Read current value
    console.log("Searching:", value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search (Uncontrolled)</h2>
      <input
        ref={inputRef} // Attach ref to input
        type="text"
        placeholder="Type to search..."
        style={{ padding: "10px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={handleClear}>Clear</button>
    </div>
  );
}

export default SearchBox;
