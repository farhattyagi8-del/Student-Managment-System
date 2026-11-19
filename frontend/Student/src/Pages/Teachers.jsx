 import "./Teacher.css"
 import teacherImg from "../assets/card3 .img jpg.jpg"
 function Teachers ()  {
    return (
        <div className="Container-1">
            <div className="card-1">
                <div className="photo-dev">
                    <img  className="img-1"src={teacherImg}></img>
                </div>
                <div className="Name-dev"></div>
                <div className="emial"></div>
                <div className="pphone-dev"></div>

            </div>
        </div>
    )
       
    
}
 export default Teachers;