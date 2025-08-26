import React, { useEffect, useState } from 'react';

const Pricing = () => {
  const [data, setData] = useState([]);
  const seriesList = ["batman", "avengers", "spiderman", "harry potter"]; // series you want

  useEffect(() => {
    const fetchAllSeries = async () => {
      try {
        let allResults = [];
        for (let series of seriesList) {
          const res = await fetch(`http://www.omdbapi.com/?apikey=812ad12e&s=${series}&type=series`);
          const json = await res.json();
          if (json.Search) {
            allResults = [...allResults, ...json.Search];
          }
        }
        setData(allResults);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchAllSeries();
  }, []);

  return (
    <div>
      <h2>Fetched Movies</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", width:"1380px" }}>
        {data.map((item) => (
          <div key={item.imdbID} style={{ width: "180px", textAlign: "center" }}>
            <img 
              src={item.Poster !== "N/A" ? item.Poster : "https://via.placeholder.com/150"} 
              alt={item.Title} 
              style={{ width: "100%", height: "250px", objectFit: "cover" }}
            />
            <p>{item.Title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
