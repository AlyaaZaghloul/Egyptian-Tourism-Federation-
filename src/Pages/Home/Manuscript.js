import React from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const Manuscript = () => {
    return(
        <div className="login-container" >
        <h1 style={{padding:"15px 0px"}}> Submit Manuscript </h1>

        <Form>
            
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Author Name" />
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Email Address" />
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Publish Date" />
        </Form.Group>


        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Article Type" />
        </Form.Group>

        <Form.Group className="mb-3">
            <input type="file" className="form-control" />
        </Form.Group>
        <Button style={{backgroundColor:"rgb(5, 37, 54)"}} className="btn btn-dark w-100" variant="primary" type="submit">
            Add
        </Button>
        </Form>
        </div>
    );
};

export default Manuscript;