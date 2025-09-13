import React from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const Register = () => {
  return (
    <div
      style={{
        backgroundImage: "url('/pl.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: 0,
        padding: 0,
        marginTop: "-93px"
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.3)",
          padding: "40px",
          borderRadius: "10px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
        }}
      >
        <h1 className="text-center mb-4">Registration</h1>

        <Form>
          <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control type="email" placeholder="Email Address" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control type="tel" placeholder="Phone Number" />
          </Form.Group>

          <Button
            style={{ backgroundColor: "rgb(253, 172, 50)" }}
            className="btn btn-dark w-100"
            variant="primary"
            type="submit"
          >
            Register
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default Register;
