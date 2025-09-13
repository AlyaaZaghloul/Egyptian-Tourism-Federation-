import React from "react";
import { Link } from "react-router-dom";

const Announcements = () => {
  return (
    <div
      className="p-5"
      style={{
        backgroundImage: "linear-gradient(rgba(24, 20, 20, 0.5), rgba(22, 17, 17, 0.5)), url('/bus.jpg')", // غطي الصورة بطبقة غامقة خفيفة
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "white",
        marginTop: "-95px"
      }}
    >
      
      <br />
      <h5 className="py-4"></h5>

      <p className="overview" style={{ fontSize: "30px" , color:"orange" , textAlign:"right"}}>البرامج التدريبة 

</p>
<p className="overview" style={{ fontSize: "16px" , color:"white" , textAlign:"right"}}>   
 

        اكتشف برامجنا التدريبيةالتي ستغير طريقة تفكيرك عن القيادة وتمنحك المهارات التي تحتاجها للتعامل مع كل تحد علي الطريق
      </p>
<div className="py-5" style={{ fontSize: "20px", color: "white", textAlign: "right" }}>
  <div>القيادة الآمنة🔸</div>
  <div>القيادة الوقائية🔸</div>
  <div>القيادة المدمجة🔸</div>
  <div>القيادة المتطورة🔸</div>
  <div>القيادة المتكاملة🔸</div>
  <div>القيادة الإقتصادية🔸</div>
  <div>القيادة في الصحراء🔸</div>
  <div>قياس المهارات للسائقين🔸</div>
  <div>الاختبارات الفنية للمركبات والإطارات🔸</div>
</div>
    </div>
  );
};

export default Announcements;
