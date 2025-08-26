import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'

const SeriesCard = ({web})=> {
  
  return (
    <>
    
    <div className='card-box'>
        <img src={web.image} alt={web.title}/>
        <h2>{web.title}</h2>
        <h4>{web.subtitle}</h4>
        <a href={web.link} target='_blank'><button>Watch Now</button></a>
        

    </div>
      
    </>
  )
}

export default SeriesCard;
