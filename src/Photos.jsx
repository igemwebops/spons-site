import { useGSAP } from "@gsap/react";
import "./Photos.css"
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);
const Photos = () => {

    useGSAP(()=>{
        gsap.utils.toArray(".Photos img").forEach((el)=>{
            gsap.from(el,{
                opacity:0,
                y:70,
                scrollTrigger:{
                    scroller:"body",
                    trigger:el,
                    // markers:true,
                    start:"top center",
                    end:"top center",
                    scrub:2
            
                }
            })
        })
    })
    return (  
        <div className="Photos">
            <img src="https://picsum.photos/seed/1/300/200" alt="Random Image 1" />
<img src="https://picsum.photos/seed/2/400/300" alt="Random Image 2" />
<img src="https://picsum.photos/seed/3/500/400" alt="Random Image 3" />
<img src="https://picsum.photos/seed/4/250/350" alt="Random Image 4" />
<img src="https://picsum.photos/seed/5/350/250" alt="Random Image 5" />
<img src="https://picsum.photos/seed/6/600/400" alt="Random Image 6" />
<img src="https://picsum.photos/seed/7/200/300" alt="Random Image 7" />
<img src="https://picsum.photos/seed/8/450/350" alt="Random Image 8" />
<img src="https://picsum.photos/seed/9/300/300" alt="Random Image 9" />
<img src="https://picsum.photos/seed/10/400/250" alt="Random Image 10" />
<img src="https://picsum.photos/seed/11/500/500" alt="Random Image 11" />
<img src="https://picsum.photos/seed/12/320/400" alt="Random Image 12" />
<img src="https://picsum.photos/seed/13/280/360" alt="Random Image 13" />
<img src="https://picsum.photos/seed/14/600/300" alt="Random Image 14" />
<img src="https://picsum.photos/seed/15/420/420" alt="Random Image 15" />
<img src="https://picsum.photos/seed/16/350/450" alt="Random Image 16" />
<img src="https://picsum.photos/seed/17/300/250" alt="Random Image 17" />
<img src="https://picsum.photos/seed/18/375/275" alt="Random Image 18" />
<img src="https://picsum.photos/seed/19/480/320" alt="Random Image 19" />
<img src="https://picsum.photos/seed/20/250/400" alt="Random Image 20" />
<img src="https://picsum.photos/seed/21/310/370" alt="Random Image 21" />
<img src="https://picsum.photos/seed/22/450/300" alt="Random Image 22" />
<img src="https://picsum.photos/seed/23/400/360" alt="Random Image 23" />
<img src="https://picsum.photos/seed/24/270/390" alt="Random Image 24" />
<img src="https://picsum.photos/seed/25/500/300" alt="Random Image 25" />
<img src="https://picsum.photos/seed/26/380/280" alt="Random Image 26" />
<img src="https://picsum.photos/seed/27/600/200" alt="Random Image 27" />
<img src="https://picsum.photos/seed/28/330/330" alt="Random Image 28" />
<img src="https://picsum.photos/seed/29/420/310" alt="Random Image 29" />
<img src="https://picsum.photos/seed/30/300/450" alt="Random Image 30" />
      </div>
    );
}
 
export default Photos;