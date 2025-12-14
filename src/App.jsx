import React from 'react'
import Card from './Components/card'
const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    payPerHour: "$120/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    payPerHour: "$110/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part-Time",
    tag2: "Senior Level",
    payPerHour: "$120/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Frontend Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    payPerHour: "$95/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "Product Designer",
    tag1: "Contract",
    tag2: "Senior Level",
    payPerHour: "$130/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    payPerHour: "$105/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "Web Interface Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    payPerHour: "$115/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    companyName: "Adobe",
    datePosted: "4 days ago",
    post: "UI Engineer",
    tag1: "Part-Time",
    tag2: "Mid Level",
    payPerHour: "$100/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/spotify.com",
    companyName: "Spotify",
    datePosted: "3 weeks ago",
    post: "Frontend Developer",
    tag1: "Contract",
    tag2: "Junior Level",
    payPerHour: "$90/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    companyName: "IBM",
    datePosted: "1 week ago",
    post: "Web Application Developer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    payPerHour: "$85/hr",
    location: "Chennai, India"
  }
];

  return (
    <div className='parent'>
      {jobOpenings.map((e, idx)=>{
        return <div key={idx}>
           <Card company={e.companyName} logo={e.brandLogo} date={e.datePosted} post={e.post} tag1={e.tag1} tag2={e.tag2} pay={e.payPerHour} location={e.location}/>
        </div>
      })}
    </div>
  )
}

export default App