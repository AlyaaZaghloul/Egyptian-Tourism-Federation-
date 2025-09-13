import React from "react";
import "../../Style/Room.css";  

const Room5 = () => {
  return (
    <div 
    className="room-container" >
      <h1 className="room-title">غرفة شركات ووكلات السفر</h1>

      <div className="room-info-box">
        <img src="/mw.jpg" style={{ width: "400px", height: "250px", display: "block", margin: "0 auto" }}/>
        <h2 className="room-title" style={{ color: "orange", fontSize: "35px", textAlign: "center" }}>
          المعلومات
        </h2>
        <p className="room-details">وتضم في عضويتها شركات السياحة الصادر بها ترخيص من وزارة السياحة وتعمل علي رعاية مصالح شركات السياحة والاعتناء بها في نطاق الخطة السياحية للدولة وتمثيلهم لدي السلطات العامة والمنظمات والهيئات المحلية  والدولية</p>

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

export default Room5;
