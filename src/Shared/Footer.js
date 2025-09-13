import React from "react";
import "../Style/Footer.css";
const Footer = () => {
    return(
        <div className="footer">
            <div className="footer-content">
                {/* تواصل معنا والعنوان */}
                <div className="footer-contact">
                
                    {/* خريطة جوجل */}
                    <div className="google-map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3457.156294533646!2d31.214537115419325!3d30.03208586671557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14e7351f6d900605%3A0x83e16f6d57632a9d!2s8%20Al%20Sad%20Al%20Aali%2C%20Ad%20Doqi%20A%2C%20Dokki%2C%20Giza%20Governorate%203753210!5e0!3m2!1sen!2seg!4v1659454953409!5m2!1sen!2seg"
                            width="100%" height="400" style={{ border: 0 }} allowFullScreen="" loading="lazy">
                        </iframe>
                    </div>
                </div>

                {/* إضافة صورة مكان اللوجو */}
                <div className="footer-logo-text">
                     <div className="footer-logo">
                        <img src="/nn.jpg" alt="Your Image" className="footer-logo-img" />
                    </div>
                    <p>الاتحاد المصري للغرف السياحيه هو اتحاد مهني انشئ بالقانون رقم 85 لسنة 1968 وتعديله الصادر بالقانون رقم 27 لسنة 2023، والذي ينص على "يقوم الاتحاد على رعاية المصالح المشتركة للنشاط السياحي والقائمين عليه في جمهورية مصر العربية".</p>
                <h3>تواصل معنا</h3>
                    <p><strong>📍Address:</strong> 8 Al Sad Al Aali, Ad Doqi A, Dokki, Giza Governorate 3753210</p>
                    <p><strong>☎️Phone:</strong> 02 37483313</p>
                    <p><strong>✉️Email:</strong> <a href="mailto:info@etf.org.eg">info@etf.org.eg</a></p>
                </div>
            </div>

            <div className="footer-rights">
                <p>حقوق النشر&copy; الإتحادالمصري للغرف السياحية,مصر,2025. جميع الحقوق محفوظة</p>
            </div>
        </div>
    );
};

export default Footer;
