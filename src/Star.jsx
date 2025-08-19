import { useEffect, useRef } from "react";

// star component
const Star = ({ destroy, id, x, y }) => {
     // create a focus so when a star appears it is auto highlighted with a box shadow
     const starRef = useRef(null);
     useEffect(() => {
          starRef.current.focus();
     }, []);

     // create a star using the prop inputs from the space component
     return (
          <p
               ref={starRef}
               tabIndex="0"
               className="star"
               style={{ left: x, top: y }}
               onClick={() => {
                    destroy(id);
               }}>
               ⭐️
          </p>
     );
};

export default Star;
