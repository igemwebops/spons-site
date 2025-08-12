import Member from "./Member.jsx";
import './Team.css'
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from "react";
import Cover from "./Cover.jsx";
gsap.registerPlugin(ScrollTrigger);
const Team = () => {
   const team = [
  { name: "Meiyapan Laksh", img: "", position: "Faculty Advisor and Primary Investigator", vertical: "" },
  { name: "Arumugam Rajavelu", img: "", position: "Guide", vertical: "" },
  { name: "Karthik Rajesh", img: "./20241020_180349~4 (1) - KARTHIK RAJESH.jpg", position: "Core", vertical: "" },
  { name: "Aldis Daniel G", img: "./Aldis_pic - Aldis Daniel G.jpg", position: "Core", vertical: "" },
  { name: "Ashwin Phillip", img: "", position: "Head - Dry Lab", vertical: "Dry Lab" },
  { name: "Rohan Krishnan", img: "./Screenshot_20240326-192451_WhatsApp - Rohan Krishnan.jpg", position: "Head - Dry Lab", vertical: "Dry Lab" },
  { name: "Skanda", img: "./PHOTO-2023-05-06-17-47-59 2 - Skandaagraja Sundhar be23b015.jpg", position: "Head - Dry Lab", vertical: "Dry Lab" },
  { name: "Harshavardhan Madhan", img: "", position: "Head - Dry Lab", vertical: "Dry Lab" },
  { name: "Vaidehi Patil", img: "./20250301_143426 - Vaidehi Patil.jpg", position: "Head - Wet Lab", vertical: "Wet Lab" },
  { name: "Oviya", img: "./IMG_20241102_162826_854 - Oviya Suresh.webp", position: "Head - Wet Lab", vertical: "Wet Lab" },
  { name: "Minkuri Ridhima Reddy", img: "./me - Minkuri Ridhima Reddy md23b015.jpg", position: "Head - Wet Lab", vertical: "Wet Lab" },
  { name: "Shreyas Balakarthikeyan", img: "", position: "Head - Wet Lab", vertical: "Wet Lab" },
  { name: "Kaarthik", img: "", position: "Head - Media and Design", vertical: "Media and Design" },
  { name: "Pranav Ram", img: "./Screenshot 2024-06-07 163916 - Pranav Ram P S bs23b012.png", position: "Head - WebOps", vertical: "WebOps" },
  { name: "Ruhaib Muhammad", img: "./IMG_20250320_230733 - Muhammad Ruhaib be22b005.jpg", position: "Head - WebOps", vertical: "WebOps" },
  { name: "Tharunika", img: "./Tharunika_igem pic - K J Tharunika.png", position: "Member - Dry Lab", vertical: "Dry Lab" },
  { name: "Abhishek Raj", img: "./IMG20250312195901 - Abhishek Raj md23b001.jpg", position: "Member - Dry Lab", vertical: "Dry Lab" },
  { name: "Karthik", img: "./IMG_20250308_152536 - Karthik A P.jpg", position: "Member - Dry Lab", vertical: "Dry Lab" },
  { name: "Sanjana Ramkumar", img: "./IMG-20250101-WA0059(2) - Sanjana Ramkumar.jpg", position: "Member - Dry Lab", vertical: "Dry Lab" },
  { name: "Harsh", img: "./IMG-20240930-WA0013 - Harsh.jpg", position: "Member - Wet Lab", vertical: "Wet Lab" },
  { name: "Shravan", img: "./Shravana Prasanna Bhat.png", position: "Member - Wet Lab", vertical: "Wet Lab" },
  { name: "Tia Anand", img: "./IMG_6978 - Tia Anand be24b015.jpg", position: "Member - Wet Lab", vertical: "Wet Lab" },
  { name: "Tej Sameer Acharya", img: "./20250307_221303 - Tej Sameer Acharya bs24b036.jpg", position: "Member - Wet Lab", vertical: "Wet Lab" },
  { name: "Nistla Sri Amritha", img: "", position: "Member - Wet Lab", vertical: "Wet Lab" },
  { name: "Joshua Bage", img: "./IMG20250312181407 - Joshua Bage me24b027.jpg", position: "Member - Media", vertical: "Media" },
  { name: "Bhagyashree Bora", img:"./IMG-20250312-WA0017 - Bhagyashree Bora md23b007.jpg", position: "Member - Media", vertical: "Media" },
  { name: "Shyam Anand", img: "./20250129_221909 - Shyam Anand ch24b099.jpg", position: "Member - WebOps", vertical: "WebOps" },
  { name: "Bhavyasri Kothauppari", img: "IMG-20240325-WA0014 - Kothauppari Bhavya Sri me23b110.jpg", position: "Member - WebOps", vertical: "WebOps" },
  { name: "Mogith", img: "./Profile - Mogith Guru A M ch23b096.jpg", position: "Member - WebOps", vertical: "WebOps" },
  { name: "Karthik A P", img: "./IMG_20250308_152536 - Karthik A P.jpg", position: "Member - Dry Lab", vertical: "Dry Lab" }
];

       
      useGSAP(()=>{
        gsap.utils.toArray(".Member").forEach((member,idx) => {
               
                gsap.from(member,{
                    opacity:0,
                    x: (idx<15 &&  idx%2==0)  || ( idx>=15  &&  idx%2!=0 ) ?-30:30,
                    y: 60,
                 
                    // stagger: 0.5,
                    duration:0.5,
                    scrollTrigger:{
                       
                        trigger:member,
                      
                        start:"top 70%",
                        end: "bottom 90%",
                        scrub:2
                    }
                })})
    },[])
   
    return ( 
        <div className="Team">
          <Cover text="MEET THE TEAM"/>
                        <h2>Advisors</h2>
            <div className="advisors">
                 {
            team.map((mem,idx)=>{
              if(mem.position!="Core" && mem.vertical=="" ) return <Member vertical={mem.vertical}  key={uuidv4()} name={mem.name} position={mem.position} img={mem.img}></Member>
            })
           }
            </div>
             <h2>Cores</h2>
          <div className="cores">
           
            {
            team.map((mem,idx)=>{
              if(mem.position=="Core") return <Member vertical={mem.vertical}  key={uuidv4()} name={mem.name} position={mem.position} img={mem.img}></Member>
            })
           }
          </div>
           <h2>Heads</h2>
          <div className="heads">
           
            {
            team.map((mem,idx)=>{
              if(mem.position.indexOf("Head")>=0) return <Member vertical={mem.vertical} key={uuidv4()} name={mem.name} position={mem.position} img={mem.img}></Member>
            })
           }
          </div>
          <h2>Members</h2>
          <div className="members">
            
            {
            team.map((mem,idx)=>{
              if(mem.position.indexOf("Member")>=0) return <Member vertical={mem.vertical} key={uuidv4()} name={mem.name} position={mem.position} img={mem.img}></Member>
            })
           }
          </div>
          
        </div>
     );
}
 
export default Team;