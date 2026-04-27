import React, { useRef, useEffect } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Agence = () => {
    const imgDivRef = useRef(null);
    const imgRef = useRef(null);

const imgArr = [
  "img1.jpg",
  "img2.jpg",
  "img3.jpg",
  "img4.jpg",
  "img5.jpg",
  "img6.jpg",
  "img7.jpg",
  "img8.jpg",
];

    // useEffect(() => {
    //     gsap.registerPlugin(ScrollTrigger);

    //     gsap.to(imgDivRef.current, {
    //         scrollTrigger: {
    //             trigger: imgDivRef.current,
    //             markers: true,
    //             start: "top 50%",
    //             end: "top -100%",
    //             scrub: true,
    //             pin: true,
    //             onUpdate:(el)=>{
    //                 let imgIndex;
    //                 if(el.progress <1){
    //                      imgIndex = Math.floor(el.progress * (imgArr.length));
    //                 }else{
    //                      imgIndex = imgArr.length - 1;
    //                 }
    //                 imgRef.current.src = imgArr[imgIndex];

    //             }
    //         }
    //     });
    // });
useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  // ✅ initial image fix
  imgRef.current.src = imgArr[0];

  gsap.to(imgDivRef.current, {
    scrollTrigger: {
      trigger: imgDivRef.current,
      markers: true,
      start: "top 20%",
      end: "top -100%",
      scrub: 1,
      pinType: "transform",
      anticipatePin:1,
      invalidateOnRefresh: true,
      pin: true,

      onUpdate: (elem) => {
        let index = Math.floor(elem.progress * (imgArr.length - 1));
        imgRef.current.src = imgArr[index];
      }
    }
  });

  return () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  };

}, []);
    return (
        <div className='w-full overflow-hidden'>
            <div className='section1 h-screen mb-[20vh]'>
                <div ref={imgDivRef} 
                    className='absolute overflow-hidden h-[20vw]  w-[16vw] top-[20vh] left-[22vw] max-md:w-[170px] max-md:h-[230px] max-[1100px]:w-[24vw] max-[1100px]:h-[28vw] max-sm:top-[22%] max-sm:left-[20vw]'>
                        <div className="h-full w-full overflow-hidden rounded-3xl">
                    <img ref={imgRef} className='h-full w-full object-cover' style={{ borderRadius: "20px" }} src="img1.jpg" alt="Agence" />
                    </div>
                </div>

                <div className='relative font-[myfont1]'>
                    <div className='mt-[50vh]'>
                        <h1 className='text-[20vw] uppercase text-center leading-[17vw]'>
                            Soixan<br/>
                            Douze
                        </h1>
                    </div>

                    <div className="pl-[42%] pr-[8%] max-lg:pl-[25%] pr-9 max-md:px-5 font-[font1] mt-20 max-sm:mt-72 ">
                        <p className="text-[2.5vw] max-md:text-2xl hyphens-auto text-justify indent-[12vw] max-md:indent-[18vw] text-white">
                        We're inquisitive and open-minded, and we make sure creativity crowds out ego from every corner.A brand is a living thing,with values,a personality and a story.If we ignore that,we can achieve short-term success,but not influence that goes the distance.We bring that perspective to every brand story we help tell.
                        </p>
                    </div>
                </div>
            </div>

            <div className='section2 h-screen'>
            </div>
        </div>
    );
};

export default Agence;