// import React from 'react'
// import SeriesCard from '../component/SeriesCard'
// import S_Data from '../component/S_Data'

// const Web_Series=()=> {
//   return (
//     <>
//     <h2 className='head'>Web Series and Shows</h2>
//         <div className='flex-box'>
//             {S_Data.map((web) => (
//                 <SeriesCard key={web.id} web={web} />
//             ))}
//         </div>
//     </>
//   );
// };

// export default Web_Series;
import React, { useState } from 'react';
import SeriesCard from '../component/SeriesCard';
import S_Data from '../component/S_Data';

const Web_Series = () => {
  const [platform, setPlatform] = useState('All');

  const platforms = ['All', ...new Set(S_Data.map(item => item.platform))];

  const filteredData =
    platform === 'All'
      ? S_Data
      : S_Data.filter(item => item.platform === platform);

  return (<>
   
  
        
      <div>
      
     

      {/* Filter Dropdown */}
      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
        className='filter-dropdown'
      >
        {platforms.map((p, index) => (
          <option key={index} value={p}>
            {p}
          </option>
        ))}
      </select>

      {/* Series Cards */}
      <div className='flex-box'>
        {filteredData.map((web) => (
          <SeriesCard key={web.id} web={web} />
        ))}
      </div>
    </div></>
    
  );
};

export default Web_Series;
