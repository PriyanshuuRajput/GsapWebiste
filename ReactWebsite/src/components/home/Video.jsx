const Video = () => {
    return (
       
            <video
                autoPlay
                loop
                muted
                className="w-full h-full object-cover block"
            >
                <source src="/videos/HeroVideo-Tu22EtKL.mp4" type="video/mp4" />
            </video>
    )
}

export default Video;