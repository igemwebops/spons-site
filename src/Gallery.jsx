import Cover from './Cover';
import './Gallery.css';
import News from './News';
import Photos from './Photos';

const Gallery = () => {
let val=0;let b=0;
    const handleNavf=()=>{
    
   let cards= document.querySelectorAll(".NewsCard")
   val=val+20;
 document.querySelector(".News").style.transform=`translateX(-${val}%)`;
//    cards.forEach((card)=>{
//     if(direction=="f"){
//     card.style.transform=`translateX(-${val+100}%)`
//     val=val+100;
//     }
//     else{
        
//           card.style.transform=`translateX(${val+100}%)`
//     val=val+100;
//     }
//    })

}
const handleNavb=()=>{
    
   let cards= document.querySelectorAll(".NewsCard")
   b=b+20;
 document.querySelector(".News").style.transform=`translateX(${b}%)`;}

    return ( 
        <div className='Gallery'>
            <Cover text= "Gallery"></Cover>
            
            
            <button id="btn-b" onClick={()=>{handleNavb()}}>&lt;</button>
            &nbsp; &nbsp;&nbsp;&nbsp;
            <button id="btn-f" onClick={()=>{handleNavf()}}>&gt;</button>

            <Photos></Photos>
        </div>
     );
}
 
export default Gallery;