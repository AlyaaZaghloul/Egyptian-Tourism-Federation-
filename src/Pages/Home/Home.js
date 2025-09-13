import React from "react";
import "../../Style/Home.css";
import Button from 'react-bootstrap/Button';
import JournalCard from "../Journal/JournalCard";
import Offcanvas from 'react-bootstrap/Offcanvas';
import { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";

const Home = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      {/* BACKGROUND SECTION */}
      <div
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          position: "relative",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          textAlign: "center",
          padding: "20px",
          marginTop: "-90px",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>الإتحاد المصري للغرف السياحية</h1>
        <p style={{ fontSize: "3rem", fontWeight: "bold", color: "white" }}>
          Egyptian Tourism Federation
        </p>
      </div>

      {/* باقي الصفحة */}
      <div className="journal-list-container p-5" style={{ backgroundColor: "#fff" }}>
       {/* <Button className="side-bar" variant="primary" onClick={handleShow}>themes</Button> */}
        <Button style={{ marginRight: "10px" }} className="side-bar" href="/search">للبحث</Button>

        <Offcanvas show={show} onHide={handleClose}>
          <Offcanvas.Header style={{ backgroundColor: "rgb(54, 33, 5)" }} closeButton>
            <Offcanvas.Title style={{ left: 40, color: "white", fontSize: "xx-large", fontFamily: "serif" }}>
              <hr />
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body style={{ backgroundColor: "rgb(243, 235, 235)" }}>
            <Sidebar />
          </Offcanvas.Body>
        </Offcanvas>

      
      </div>
    </>
  );
};

export default Home;
