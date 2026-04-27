import Video from "./video";

const HomeHeroTopText = () => {
    return (
        <div className='font-[myfont1] text-center text-white h-full w-full flex flex-col justify-center items-center '>

            <div className='text-[8vw] uppercase leading-none flex justify-center items-center'>
                The spark for
            </div>

            <div className='text-[8vw] uppercase leading-none flex justify-center items-center '>
                <div className="h-[6vw] w-[10vw] rounded-full overflow-hidden flex items-center justify-center ">
                    <Video />
                </div>
                creative
            </div>

            <div className='text-[8vw] uppercase leading-none flex justify-center items-center'>
                starts here.
            </div>

        </div>
    );
};

export default HomeHeroTopText;