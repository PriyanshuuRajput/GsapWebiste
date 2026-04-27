import React from 'react';
import Video from '../components/home/video';
import HomeHeroTopText from '../components/home/homeHeroTopText';
import HomeHeroBottomText from '../components/home/homeHeroBottomText';

const Home = () => {
    return (
        <div className="relative h-screen w-screen overflow-hidden">
        <div className="h-screen w-screen absolute ">
            <Video/>
        </div>
        <div className="h-screen w-screen relative z-10 flex flex-col ">
            <HomeHeroTopText/>
        <HomeHeroBottomText/>
        
        </div>
       </div>
    );
}
export default Home;