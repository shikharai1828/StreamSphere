import React, { useEffect, useState } from 'react';

const FetchAPIData = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://www.omdbapi.com/?s=avengers&apikey=812ad12e")
      .then((response) => response.json())
      .then((json) => {
        if (json.Search) {
          setData(json.Search);
        }
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <>
      <h2>Fetched Data</h2>
      <ul>
        {data.slice(0, 5).map((item) => (
          <li key={item.imdbID}>{item.Title}</li>
        ))}
      </ul>
    </>
  );
};

export default FetchAPIData;
