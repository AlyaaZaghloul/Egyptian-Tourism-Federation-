import React from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../../Style/Sidebar.css";
import img3 from "../../Assets/HU.png"

const Sidebar = () => {

  return(

    <div>
     
      <img style={{height:"200px", width:"400px", marginLeft:"-25px", marginTop:"-35px"}} src={img3} alt="journal-img"/>
      <hr/>
     
      <div className="buttons" 
        style={{position:'absolute',
        bottom:25,
        left:60,
        fontSize:"150%",
        fontFamily:"serif"}}>
          <Nav>
              <Link className ="info" to = {"/editorial-board"}>Editorial Board</Link>
          </Nav>
          <Nav>
              <Link className ="info" to = {"/author-guidelines"}>Author Guidelines</Link>
          </Nav>
          <Nav>
              <Link className ="info" to = {"/peer-review-process"}>Peer Review Process</Link>
          </Nav>
          <Nav> 
              <Link className ="info" to = {"/aims-scope"}>Aims & Scope</Link>
          </Nav>
          <Nav>
              <Link className ="info" to = {"/print-issn"}>Print ISSN</Link>
          </Nav>
          <Nav> 
              <Link className ="info" to = {"/online-issn"}>Online ISSN</Link>
          </Nav>
        </div>
      <hr/>
    </div>
  );
  
};

export default Sidebar ;