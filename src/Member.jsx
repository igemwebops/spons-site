import { useState } from 'react';
import './Member.css';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from 'react';


const Member = ({name, position, img, vertical}) => {
    // const [x, setX] = useState(0);
    // const [y, setY] = useState(0);
    // const [ry, setRy] = useState();
    // const [rx, setRx] = useState();
    // const handleMove= (e)=>{
    //   let rect = e.target.parentElement.getBoundingClientRect()
    //     setX(e.clientX - rect.left);
    //     setY(e.clientY - rect.top)
    //     setRx(rect.height/2 - y);
    //     setRy(rect.width/2 - x);
    //     console.log(rect.width/2)
    //     console.log(ry/20)
        
    //          e.target.style.transform=`rotateY(${-ry/40}deg) rotateX(${rx/20}deg)`
   
    // }

   
        
      

    return (
        <div className='Member'>
            <div className='content' 
            onMouseLeave={(e)=>{e.target.style.transform=`rotateY(0deg)`}}>
                <img className='pic' src={img} alt="" />
                <div className='mem-info'>
                    <p className='name'>
                       {name}
                    </p>
                    <p className='pos'>
                      {vertical} {position!="Core" && vertical==""?position:""}
                    </p>
                </div>
            </div>
        </div>


    );
}

export default Member;