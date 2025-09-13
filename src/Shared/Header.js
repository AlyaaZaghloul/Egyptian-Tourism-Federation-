import React from "react";
import "../Style/Header.css";
import image from "../Assets/favicon.ico";
import { Link } from "react-router-dom";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Container from 'react-bootstrap/Container';

const Header = () => {

    return(
        <>
              <Navbar className="transparent-navbar" variant="dark">
              <Container className="header">

                  <Navbar.Brand>
                    <Link className ="nav-link" to = {"/"}> 
                      <div className="logo">
                        <img style={{width:"65px"}} src={image} alt="Logo">
                        </img>
                      </div>
                    </Link>
                  </Navbar.Brand>

                  <Nav className="me-auto">
                    
                  <NavDropdown title="الغرف">
                  <NavDropdown.Item as={Link} to="/room2">غرفة الغوص</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/room3">غرفة المطاعم</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/room4">غرفة الفنادق</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/room1">غرفة العاديات</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/room5">غرفة وكالات السفر</NavDropdown.Item>
                   </NavDropdown>

                    <Link className ="nav-link" to = {"/archives"}> الأخبار</Link>
                    <Link className ="nav-link" to = {"/announcements"}>البرامج التدريبية</Link>                   
                    <Link className ="nav-link" to = {"/about"}>من نحن</Link>
                    <Link className ="nav-link" to = {"/"}> الرئيسية </Link>
                    </Nav>

                  <Nav>
                    <Link className ="nav-link" to = {"/login"}> تسجيل الدخول </Link>
                    <Link className ="nav-link" to = {"/register"}> مستخدم جديد </Link>
                  </Nav>
              </Container>
            </Navbar>
        </>
    );
};

export default Header;

