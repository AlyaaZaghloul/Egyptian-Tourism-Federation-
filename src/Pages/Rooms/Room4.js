import React from "react";
import "../../Style/Room.css";  

const Room4 = () => {
  return (
    <div 
    className="room-container" >
      <h1 className="room-title">غرفةالمنشآت الفندقية</h1>

      <div className="room-info-box">
        <img src="/ff.png" style={{ width: "400px", height: "250px", display: "block", margin: "0 auto" }}/>
        <h2 className="room-title" style={{ color: "orange", fontSize: "35px", textAlign: "center" }}>
          المعلومات
        </h2>
        <p className="room-details">
        وتضم في عضويتها المنشآت الفندقية الصادر بها ترخيص من وزارة السياحة وتعمل علي الارتقاء بالقطاع الفندقي في مصر من خلال نشر المعرفة وتبادل الخبرات والقضاء علي المعوقات التي تمنع ازدهاره ,كذلك التدريب المهني المستمر  للارتقاء بالعاملين بالفنادق المصرية
        </p>

        <div className="room-links">
          <div className="room-facebook">
            <a
              href="https://www.facebook.com/etfegypt/photos_by?locale=ar_AR"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
          <div className="room-map">
            <a
              href="https://www.google.com/maps/place/Egyptian+Tourism+Federation"
              target="_blank"
              rel="noopener noreferrer"
            >
              Location
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Room4;
