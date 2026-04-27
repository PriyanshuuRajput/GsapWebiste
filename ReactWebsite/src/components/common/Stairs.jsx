import { useLocation } from 'react-router-dom';
import { useRef } from 'react';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);


const Stairs = (props) => {
    const location = useLocation().pathname;
    const stairRef = useRef(null);
    const pageRef = useRef(null);

useGSAP(() => {
  const stairs = stairRef.current.querySelectorAll(".stair");

  const tl = gsap.timeline();

  tl.set(stairRef.current, { autoAlpha: 1 });

  tl.from(stairs, {
    height: 0,
    duration: 0.4,
    stagger: {
      amount: 0.25,
      from: "end",
    },
  });

  tl.to(stairs, {
    y: "100%",
    duration: 0.4,
    stagger: {
      amount: 0.25,
    },
  });

  tl.set(stairRef.current, { autoAlpha: 0 });

  tl.set(stairs, { y: "0%" });

  gsap.from(pageRef.current, {
    opacity: 0,
    scale: 1.2,
    duration: 0.5,
    delay: 0.6,
  });
console.log("animation triggered");
console.log(stairs);
stairRef.current.style.background = "red";
}, [location]);

    return (
        <div ref={stairRef} className="h-screen w-full fixed z-[999] top-0 ">
        <div className="h-full w-full flex  items-end">
        <div className=' stair h-0 w-1/5 bg-black'>

        </div>
        <div className='stair h-0 w-1/5 bg-black'>

        </div>
        <div className='stair h-0 w-1/5 bg-black'>

        </div>
        <div className='stair h-0 w-1/5 bg-black'>

        </div>
        <div className='stair  w-1/5 bg-black'>

        </div>
      </div>
        <div ref={pageRef}>
            {props.children}
        </div>
        </div>
    );
};

export default Stairs;