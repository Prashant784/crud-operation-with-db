const db = require("../db");


exports.addStudent = (req, res) => {
  const { name, email } = req.body;
  const query = "INSERT INTO Students (name, email) VALUES (?, ?)";
  
  db.query(query, [name, email], (err, result) => {
    if (err) {
      console.error("Insert Error:", err);
      return res.status(500).json({ message: "Insert failed" });
    }
    console.log("Inserted:", { id: result.insertId, name, email });
    res.json({ id: result.insertId, name, email });
  });
};


exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const query = "UPDATE Students SET name=?, email=? WHERE id=?";
  
  db.query(query, [name, email, id], (err, result) => {
    if (err) {
      console.error("Update Error:", err);
      return res.status(500).json({ message: "Update failed" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    console.log("Updated:", { id, name, email });
    res.json({ id, name, email });
  });
};


exports.deleteStudent = (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM Students WHERE id=?";
  
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Delete Error:", err);
      return res.status(500).json({ message: "Delete failed" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    console.log("Deleted student with id:", id);
    res.json({ message: "Student deleted", id });
  });
};
