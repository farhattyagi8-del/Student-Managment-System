 import "./Teacher.css"
 import teacherImg from "../assets/card3 .img jpg.jpg"
 import { FaPhoneAlt } from "react-icons/fa";
 import { MdEmail } from "react-icons/md";
 function Teachers ()  {
    return (
        <div className="Container-1">
            <div className="card-1">
                <div className="photo-dev">
                <img  className="img-1"src={teacherImg}></img>
                </div>
                <div className="Name-dev"><h3>Tarun Tomar</h3> <p>Computer Science</p></div>
                <div className="Info"> <MdEmail /> <FaPhoneAlt /></div>

            </div>
        </div>
    )
       
    
}
 export default Teachers;