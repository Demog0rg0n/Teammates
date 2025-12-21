import { FC } from 'react'

const HeroBlob: FC = () => {
    return (
        <svg id="sw-js-blob-svg" viewBox="17 5 80 80" xmlns="http://www.w3.org/2000/svg" version="1.1" className='hero__image__blob'>
            {/* <defs>
                <linearGradient id="sw-gradient" x1="0" x2="1" y1="1" y2="0">
                <stop id="stop1" stop-color="rgba(248, 117, 55, 1)" offset="0%"></stop>                            
                <stop id="stop2" stop-color="rgba(251, 168, 31, 1)" offset="100%"></stop>
                </linearGradient>
            </defs> */}
            <path d="M19.1,-29.6C25.6,-29.3,32.3,-25.9,37.5,-20.4C42.6,-15,46.3,-7.5,43,-1.9C39.6,3.7,29.3,7.3,22.6,10C15.8,12.7,12.5,14.4,9.4,16.7C6.2,19,3.1,21.8,-1.1,23.8C-5.4,25.8,-10.8,26.9,-15.6,25.6C-20.5,24.2,-24.8,20.6,-25.4,15.9C-25.9,11.2,-22.6,5.6,-23.6,-0.6C-24.6,-6.8,-29.9,-13.5,-29.9,-19.2C-29.9,-24.8,-24.8,-29.4,-18.9,-30.1C-13,-30.8,-6.5,-27.7,-0.1,-27.5C6.3,-27.3,12.6,-30,19.1,-29.6Z" width="100%" height="100%" transform="translate(50 50)" stroke-width="0"></path>
        </svg>
    )
}

export default HeroBlob