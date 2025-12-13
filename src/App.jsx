import React from 'react'
import Box from './components/box';
import './App.css';
const App = () => {
   const players = [
  {
    name: "Virat Kohli",
    position: "Batsman",
    price: 15000000,
    imageAddress: "https://pbs.twimg.com/media/GzHAhFLaQAAyfuR.jpg",
    desc: "Aggressive top-order batsman",
    details: "Former Indian captain, known for consistency and chasing ability"
  },
  {
    name: "Rohit Sharma",
    position: "Batsman",
    price: 14500000,
    imageAddress: "https://m.media-amazon.com/images/I/6158nV-T-ML.jpg",
    desc: "Explosive opening batsman",
    details: "Record holder for multiple double centuries in ODIs"
  },
  {
    name: "KL Rahul",
    position: "Wicket-Keeper Batsman",
    price: 11000000,
    imageAddress: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5z5lGdEEk0a3ng4WaM3ODdCotwcWDC9gWcw&s",
    desc: "Stylish and versatile batsman",
    details: "Can open or play in middle order, reliable wicket-keeper"
  },
  {
    name: "Hardik Pandya",
    position: "All-Rounder",
    price: 13000000,
    imageAddress: "https://images.news18.com/ibnlive/uploads/2022/10/hardik-pandya-celebration-asia-cup-2022-ap-1-166576746516x9.jpg?impolicy=website&width=400&height=225",
    desc: "Fast-bowling all-rounder",
    details: "Provides balance with power hitting and seam bowling"
  },
  {
    name: "Ravindra Jadeja",
    position: "All-Rounder",
    price: 12000000,
    imageAddress: "https://static.punjabkesari.in/multimedia/2025_2image_19_59_292090904ravindrajadeja.jpg",
    desc: "Spin all-rounder",
    details: "Excellent fielder, economical bowler, handy lower-order batsman"
  },
  {
    name: "Suryakumar Yadav",
    position: "Batsman",
    price: 10000000,
    imageAddress: "https://printitnice.com/wp-content/uploads/2023/10/69-scaled.jpg",
    desc: "Innovative middle-order batsman",
    details: "Known for 360-degree shots, especially strong in T20s"
  },
  {
    name: "Rishabh Pant",
    position: "Wicket-Keeper Batsman",
    price: 12500000,
    imageAddress: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqdS7Kwqr-AlBU27_eyzI-dngcUsw1SjfaNA&s",
    desc: "Fearless wicket-keeper batsman",
    details: "Match-winner with aggressive batting style"
  },
  {
    name: "Jasprit Bumrah",
    position: "Bowler",
    price: 14000000,
    imageAddress: "https://resize.indiatvnews.com/en/resize/newbucket/1080_-/2023/08/untitled-design-2023-08-22t192311-1692815010.jpg",
    desc: "Right-arm fast bowler",
    details: "Deadly yorkers, leading strike bowler for India"
  },
  {
    name: "Mohammed Shami",
    position: "Bowler",
    price: 10500000,
    imageAddress: "https://m.media-amazon.com/images/I/61OWbpce9sL._AC_UF894,1000_QL80_.jpg",
    desc: "Fast bowler",
    details: "Known for seam movement and consistency"
  },
  {
    name: "Kuldeep Yadav",
    position: "Bowler",
    price: 9000000,
    imageAddress: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVg9kIWmNLOUMMCQykeQD2FYF96mrFh0oUAg&s",
    desc: "Left-arm wrist spinner",
    details: "Provides wicket-taking option in middle overs"
  },
  {
    name: "Bhuvneshwar Kumar",
    position: "Bowler",
    price: 9500000,
    imageAddress: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsQ840OfPd0k3H1p_2WOi3zfy3TuOx3oSPaQ&s",
    desc: "Swing bowler",
    details: "Effective with new ball and at the death"
  }
];
  return (
    <div className="screen">
    {players.map((player,idx)=>{
      return <div key={idx}>
        <Box price={player.price} name={player.name} position={player.position} imageAddress={player.imageAddress} desc={player.desc} details={player.details}/> 
      </div>
    })}
    </div>
  )
}

export default App;