import React from "react";
import "../../Style/Room.css";  

const Room3 = () => {
  return (
    <div 
    className="room-container" >
      <h1 className="room-title">غرفةالمنشآت والمطاعم السياحية</h1>
      <img src="/se.jpg" style={{ width: "400px", height: "250px", display: "block", margin: "0 auto" }}/>
      <div className="room-info-box">
        <h2 className="room-title" style={{ color: "orange", fontSize: "35px", textAlign: "center" }}>
          المعلومات
        </h2>
        <p className="room-details">وتضم في عضويتها المنشآت السياحية الصادر بها ترخيص من وزارة السياحة وتعمل علي رعاية ودعم المنشآت والمطاعم السياحية والإرتقاء بالخدمة المقدمة </p>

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

export default Room3;
