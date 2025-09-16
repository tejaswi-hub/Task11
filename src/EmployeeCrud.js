import React, { useState } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";

const EmployeeCrud = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Tejaswi", role: "Developer" },
    { id: 2, name: "Prajakta", role: "Designer" },
  ]);

  const [show, setShow] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({ name: "", role: "" });

  const handleShow = (employee = null) => {
    setEditingEmployee(employee);
    if (employee) {
      setFormData({ name: employee.name, role: employee.role });
    } else {
      setFormData({ name: "", role: "" });
    }
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (editingEmployee) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editingEmployee.id ? { ...emp, ...formData } : emp
        )
      );
    } else {
      const newEmployee = {
        id: employees.length + 1,
        ...formData,
      };
      setEmployees([...employees, newEmployee]);
    }
    handleClose();
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-3">Employee CRUD Operation</h2>
      <Button variant="primary" onClick={() => handleShow()}>
        + Add Employee
      </Button>

      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => handleShow(emp)}
                >
                  Edit
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingEmployee ? "Edit Employee" : "Add Employee"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
              />
            </Form.Group>
            <Form.Group className="mt-2">
              <Form.Label>Role</Form.Label>
              <Form.Control
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Enter role"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSave}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default EmployeeCrud;
