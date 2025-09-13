import React from "react";
import { Form } from "react-bootstrap";

const Search = () => {
  return (
    <div
      style={{
        minHeight: "80vh",
        backgroundImage: 'url("/bg.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        marginTop :"-90px",
      }}
    >
      <Form style={{ width: "100%", maxWidth: "500px", backgroundColor: "rgba(255, 255, 255, 0.85)", padding: "20px", borderRadius: "10px" }}>
        <Form.Control
          type="text"
          placeholder="...ابحث"
          style={{
            border: "2px solid #cde0c9",
            borderRadius: "8px",
            height: "50px",
            fontSize: "16px",
            textAlign: "right",
          }}
        />
      </Form>
    </div>
  );
};

export default Search;
