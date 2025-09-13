import React from "react";
import JournalCard from "../Journal/JournalCard";

const Archives = () => {
  const containerStyle = {
    padding: "20px",
    fontFamily: "'Cairo', sans-serif",
    direction: "rtl",
    backgroundColor: "#f9f9f9",
    paddingTop: "100px", 
    minHeight: "100vh",
    backgroundImage: "url('/ne.jpg')", 
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    marginTop: "-95px",
  };

  const headingStyle = {
    padding: "20px 0",
    borderBottom: "2px solid #ddd",
    fontSize: "24px",
    fontWeight: "bold",
    color: "white",
  };

  const cardGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  };

  return (
    <div style={containerStyle}>
      <h4 style={headingStyle}>أخبار عن الإتحاد</h4>
      <div style={cardGridStyle}>
        <JournalCard
          image="/ma.jpeg"
          overview="أكد حسام الشاعر رئيس الإتحاد المصري للغرف السياحية أن مشروع تطوير و إحياء منطقة نزلة السمان الذي بدأت"
          pdfLink="/المزيد/article1.pdf"
        />
        <JournalCard
          image="/wz.jpeg"
          overview="ينظم اليوم الاتحاد المصري للغرف السياحية بالتعاون مع مصلحة الضرائب المصرية حلقة نقاشية وندوة"
          pdfLink="/pdf/article3.pdf"
        />
        <JournalCard
          image="/me.jpg"
          overview={
            <span style={{ fontSize: "16px" }}>
              مقتطفات من حفل السحور الذي أقامه الإتحاد المصري للغرف السياحية برئاسة السيد الأستاذ حسام الشاعر بحضور العديد
            </span>
          }
          pdfLink="/pdf/article4.pdf"
        />
        <JournalCard
          image="/co.jpg"
          overview="اتحاد الغرف السياحية يستقبل وفدا عمانيا لبحث فرص الاستثمار السياحي وتنظيم برامج مشتركة"
          pdfLink="/pdf/article2.pdf"
        />
        <JournalCard
          image="/am.jpg"
          overview="في إطار التعاون والتنسيق بين الإتحاد المصري للغرف السياحية ومصلحة الضرائب المصرية"
          pdfLink="/pdf/article5.pdf"
        />
        <JournalCard
          image="/wh.jpg"
          overview="في إطار جهود الاتحاد المصري للغرف السياحية لحل المشاكل التي تواجه القطاع السياحي بكافة أنشطته"
          pdfLink="/pdf/article6.pdf"
        />
      </div>
    </div>
  );
};

export default Archives;




