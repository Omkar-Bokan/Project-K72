import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import carl from '../assets/Carl_480x640.jpg';
import camille from '../assets/CAMILLE_480X640_2.jpg';
import chantalG from '../assets/ChantalG_480x640.jpg';
import claire from '../assets/Claire_480x640.jpg';
import hugoJoseph from '../assets/HugoJoseph_480x640.jpg';
import joel from '../assets/joel_480X640_3.jpg';
import lawrence from '../assets/Lawrence_480x640.jpg';
import maxime from '../assets/MAXIME_480X640_2.jpg';
import meggie from '../assets/MEGGIE_480X640_2.jpg';
import mel from '../assets/MEL_480X640.jpg';
import michele from '../assets/Michele_480x640.jpg';
import myleneS from '../assets/MyleneS_480x640.jpg';
import olivier from '../assets/Olivier_480x640.jpg';
import sophieA from '../assets/SophieA_480x640.jpg';

const Agency = () => {

  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const imageArray = [
    carl,
    camille,
    chantalG,
    claire,
    hugoJoseph,
    joel,
    lawrence,
    maxime,
    meggie,
    mel,
    michele,
    myleneS,
    olivier,
    sophieA
  ]

  useGSAP(function(){
    gsap.to(imageDivRef.current,{
      scrollTrigger:{
        trigger:imageDivRef.current,
        start:"top 25%",
        end:"end -110%",
        pin:true,
        pinSpacing:true,
        pinReparent:true,
        pinType:"transform",
        scrub:1,
        anticipatePin:1,
        invalidateOnRefresh:true,
        onUpdate:(elem)=>{

          let imageIndex;

          if(elem.progress < 1){
            imageIndex = Math.floor(elem.progress * imageArray.length)
          }else{
            imageIndex = imageArray.length - 1
          }

          imageRef.current.src = imageArray[imageIndex];
        }
      }
    })
  })

  return (
    <div>
      <div className='section1 relative py-1 text-black'>
      <div ref={imageDivRef} className='absolute overflow-hidden h-[20vw] rounded-3xl w-[15vw] top-96 left-[30vw]'>
        <img ref={imageRef} className='h-full object-cover w-full ' src={imageArray[0]} alt="" />
      </div>
      <div className='relative font-[font2]'>
      <div className='mt-[55vh]'>
        <h1 className='text-[19vw] text-center uppercase leading-[17vw]'>SEVEN7Y <br />
TWO</h1>
      </div>
      <div className='pl-[40%] mt-20'>
        <p className='text-6xl'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
      </div>
    </div>
    </div>
    <div className='section2 h-screen'>
    </div>
    </div>
  )
}

export default Agency
