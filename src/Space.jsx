import React, { useState, useEffect } from "react";
import Star from "./Star.jsx";

function Space() {
     // create stars list as an empty array
     const [stars, setStars] = useState([]);

     // every 2.5 seconds generate a new star and add that to the star list
     useEffect(() => {
          const intervalId = setInterval(() => {
               const newStar = {
                    id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                    x: Math.random() * (window.innerWidth - 50),
                    y: Math.random() * (window.innerHeight - 50),
               };
               setStars((prev) => [...prev, newStar]);
          }, 2500);
          return () => clearInterval(intervalId);
     }, []);

     // function that will destroy a star on click
     function destroy(targetStarId) {
          const newDestroyedStarSet = stars.filter((star) => star.id !== targetStarId);
          setStars(newDestroyedStarSet);
     }

     // display all stars in stars list as individual star components
     return (
          <div className="star-container">
               {stars.map((star) => (
                    <Star key={star.id} destroy={destroy} id={star.id} y={star.y} x={star.x} />
               ))}
          </div>
     );
}

export default Space;
