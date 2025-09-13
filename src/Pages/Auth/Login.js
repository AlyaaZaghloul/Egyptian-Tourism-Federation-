import React from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "../../Style/Login.css";

const Login = () => {
  return (
    <div
      style={{
        backgroundImage: "url('/pl.jpg')", // غيّري اسم الصورة حسب مكانها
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
          backgroundColor: "rgba(255, 255, 255, 0.3)", // بوكس شفاف
          padding: "40px",
          borderRadius: "10px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          backdropFilter: "blur(6px)",
        }}
      >
        <h1 className="text-center mb-4">Login</h1>

        <Form>
          <Form.Group className="mb-3">
            <Form.Control
              type="email"
              placeholder="Email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              type="password"
              placeholder="Password"
              required
            />
          </Form.Group>

          <Button
            className="btn btn-dark w-100"
            style={{ backgroundColor: "rgb(253, 172, 50)" }}
            variant="primary"
            type="submit"
          >
            Login
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default Login;
