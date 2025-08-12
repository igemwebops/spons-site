import { useEffect } from 'react';
import './Cover.css'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
const Cover = ({text}) => {
    let str=text;
    let arr=[];
    for(let i=0;i<str.length;i++){
        arr.push(str[i]);
    }
    useGSAP(()=>{
        gsap.from(".letter",{
            
            opacity:0,
            stagger:0.2,
            delay:1,
            duration:0.2
        });
        // gsap.utils.toArray(".letter").forEach((element,idx) => {
            // gsap.from(element,{
            //     opacity:0,
            //     y:40,
            //     stagger:0.2,
            //     duration:1,
            //     delay:1
            // })
            
        // });
    })
    return ( 
        <div className="Cover">
            <h1>{
                arr.map((el)=>{
                    return <span className='letter'>{el}</span>
                })}
            </h1>
        </div>
     );
}
 
export default Cover;