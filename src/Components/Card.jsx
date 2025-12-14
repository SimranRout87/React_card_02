import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (Props) => {
  return (
      <div className='parent'>
      <div className="card">
       
<div className="top">
          <img src={logo} alt="" />
          <button>Save <Bookmark size={15} /></button> 
          </div>

<div className="center">
  <h5>{Props.company} <span>{Props.date}</span></h5>
  <h3>{Props.post}</h3>
 <div className="job-info">
    <h4>{Props.tag1}</h4>
    <h4>{Props.tag2}</h4>
  </div>
</div>

  <div className="bottom">
  <div className="left">
    <h3>{Props.pay}</h3>
    <p>{Props.location}</p>
  </div>
  <button id="btn">Apply now</button>
</div>
      </div>
    </div>
  )
}

export default Card