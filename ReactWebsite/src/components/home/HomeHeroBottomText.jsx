import { Link } from 'react-router-dom';

const HomeHeroBottomText = () => {
    return (
        <div className='font-[font2] flex items-center justify-center gap-6 text-white uppercase'>                                       
            <div className='border-6 hover:border-[#D3FD50] hover:text-[#D3FD50] h-45 border-white rounded-full s uppercase'>
                <Link className='text-[6vw] mt-6 p-[50px]' to="/projets">Projets</Link>
            </div>
            <div className='border-6 hover:border-[#D3FD50] hover:text-[#D3FD50] h-45 border-white rounded-full  uppercase'>
                <Link className='text-[6vw] mt-6 p-[50px]' to="/agence">Agence</Link>
            </div>
        </div>
    );
}
export default HomeHeroBottomText;
 