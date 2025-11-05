import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projet/ProjetCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import image1 from '../assets/workimage2.jpg';
import image2 from '../assets/workimage3.jpg';
import image3 from '../assets/workimage4.jpg';
import image4 from '../assets/workimage5.jpg';
import image5 from '../assets/workimage6.jpg';
import image6 from '../assets/workimage7.jpg';
import image7 from '../assets/workimage8.jpg';
import image8 from '../assets/workimage9.jpg';
import image9 from '../assets/workimage10.jpg';
import image10 from '../assets/workimage11.jpg';
import image11 from '../assets/workimage12.jpg';
import image12 from '../assets/workimage13.jpg';
import image13 from '../assets/workimage14.jpg';
import image14 from '../assets/workimage15.jpg';
import image15 from '../assets/workimage16.jpg';
import image16 from '../assets/workimage17.jpg';

const Projets = () => {

  const projets = [
    { image1: image1, image2: image2 },
    { image1: image3, image2: image4 },
    { image1: image5, image2: image6 },
    { image1: image7, image2: image8 },
    { image1: image9, image2: image10 },
    { image1: image11, image2: image12 },
    { image1: image13, image2: image14 },
    { image1: image15, image2: image16 }
  ]


  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 100%',
        end: 'top -150%',
        scrub: true
      }
    })
  })

  return (
    <div className='lg:p-4 p-2 mb-[100vh]'>
      <div className=' pt-[45vh]'>
        <h2 className='font-[font2] lg:text-[9.5vw] text-7xl uppercase'>Projets<sup className='text-[2vw] top-[-6vw]'>16</sup></h2>
      </div>
      <div className='-lg:mt-20 lol'>
        {projets.map(function (elem, idx) {
          return <div key={idx} className='hero w-full lg:h-[850px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
            <ProjectCard image1={elem.image1} image2={elem.image2} />
          </div>
        })}

      </div>
    </div>
  )
}

export default Projets