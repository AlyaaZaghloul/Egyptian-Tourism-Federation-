import React from "react";
import "../../Style/JournalCard.css";
import { Link } from "react-router-dom";
import { Nav } from "react-bootstrap";
import Card from 'react-bootstrap/Card';

const JournalCard = ({ image, overview, pdfLink }) => {
  return (
    <Card className="journal">
      {/* الصورة فوق */}
      <Card.Img variant="top" src={image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />

      <Card.Body>
        {/* الكلام تحت الصورة */}
        <Card.Text className="overview">{overview}</Card.Text>
        <Link className="btn btn-dark w-100" to={pdfLink}>المزيد</Link>
      </Card.Body>
    </Card>
  );
};

export default JournalCard;



