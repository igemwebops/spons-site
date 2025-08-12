import './News-card.css';
const NewsCard = ({img,text}) => {
    return ( 
        <div className="NewsCard">
            <div className="cover-img">
                <img src={img} alt="" />
            </div>
            <div className="text">
                <p>
                    {text}
                </p>
            </div>
        </div>
     );
}
 
export default NewsCard;