import React from "react";
import "../../Style/Room.css";  // المسار الصحيح

const Room1 = () => {
  return (
    <div 
    className="room-container" 
    >     
      <h1  className="room-title">غرفة محال العاديات والسلع</h1>
      <img src="/aa.jpeg" style={{ width: "600px", height: "300px", display: "block", margin: "0 auto" }}/>
      <div className="room-info-box">
        <h2 className="room-title" style={{ color: "orange", fontSize: "35px", textAlign: "center",marginTop:"20px" }}>المعلومات</h2>
        <p className="room-details">وتضم في عضويتها منشآت بيع العاديات والسلع السياحية الصادر بها ترخيص من وزارة السياحة وتعني بأعضائها ونشاطهم في تجارة السلع السياحية  بهدف تطوير المنتج ورفع مستوي العاملين والعمل علي حل مشاكلهم وتمثيلهم أمام جهات الاختصاص</p>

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

export default Room1;
