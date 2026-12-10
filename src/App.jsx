import { useState } from "react";
import {
GraduationCap,
Users,
UserPlus,
Search,
Trash2,
BookOpen,
Mail,
Phone,
Hash,
} from "lucide-react";
import "./App.css";

function App() {
const [students, setStudents] = useState([]);
const [search, setSearch] = useState("");

const [form, setForm] = useState({
name: "",
admission: "",
email: "",
phone: "",
course: "",
});

const handleChange = (e) => {
setForm({ ...form, [e.target.name]: e.target.value });
};

const registerStudent = (e) => {
e.preventDefault();

if (students.some((student) => student.admission.toLowerCase() === form.admission.trim().toLowerCase())) {
  alert("This admission number is already registered.");
  return;
}

setStudents([
  ...students,
  {
    ...form,
    id: Date.now(),
    name: form.name.trim(),
    admission: form.admission.trim(),
  },
]);

setForm({
  name: "",
  admission: "",
  email: "",
  phone: "",
  course: "",
});

};

const deleteStudent = (id) => {
setStudents(students.filter((student) => student.id !== id));
};

const filteredStudents = students.filter((student) =>
"${student.name} ${student.admission} ${student.course}"
.toLowerCase()
.includes(search.toLowerCase())
);

return (
<div className="dashboard">
<aside className="sidebar">
<div className="brand">
<GraduationCap size={32} />
<span>EduRegister</span>
</div>

    <p className="menu-label">MAIN MENU</p>

    <div className="nav-item active">
      <Users size={19} />
      Dashboard
    </div>

    <div className="nav-item">
      <UserPlus size={19} />
      Students
    </div>

    <div className="sidebar-bottom">
      <p>STUDENT MANAGEMENT</p>
      <span>Simple. Smart. Efficient.</span>
    </div>
  </aside>

  <main className="main-content">
    <header className="topbar">
      <div>
        <p className="welcome">WELCOME BACK</p>
        <h1>Student Dashboard</h1>
      </div>
      <div className="admin-avatar">A</div>
    </header>

    <section className="stats">
      <div className="stat-card">
        <div className="stat-icon purple"><Users /></div>
        <div>
          <p>Total Students</p>
          <h2>{students.length}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon orange"><BookOpen /></div>
        <div>
          <p>Available Courses</p>
          <h2>5</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon green"><UserPlus /></div>
        <div>
          <p>New Registrations</p>
          <h2>{students.length}</h2>
        </div>
      </div>
    </section>

    <section className="registration-card">
      <div className="section-heading">
        <div>
          <h2>Register New Student</h2>
          <p>Enter the student's information below.</p>
        </div>
        <UserPlus size={25} />
      </div>

      <form onSubmit={registerStudent}>
        <div className="form-grid">
          <label>
            Full Name
            <div className="input-wrapper">
              <Users size={17} />
              <input
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label>
            Admission Number
            <div className="input-wrapper">
              <Hash size={17} />
              <input
                name="admission"
                placeholder="e.g. EDU001"
                value={form.admission}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label>
            Email Address
            <div className="input-wrapper">
              <Mail size={17} />
              <input
                type="email"
                name="email"
                placeholder="student@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label>
            Phone Number
            <div className="input-wrapper">
              <Phone size={17} />
              <input
                type="tel"
                name="phone"
                placeholder="+254..."
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label className="full-width">
            Course
            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              required
            >
              <option value="">Select a course</option>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Business Administration</option>
              <option>Engineering</option>
              <option>Education</option>
            </select>
          </label>
        </div>

        <button className="submit-button" type="submit">
          <UserPlus size={18} />
          Register Student
        </button>
      </form>
    </section>

    <section className="students-card">
      <div className="students-heading">
        <div>
          <h2>Registered Students</h2>
          <p>Manage your student records.</p>
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Admission No.</th>
              <th>Email</th>
              <th>Course</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td className="student-name">{student.name}</td>
                <td>{student.admission}</td>
                <td>{student.email}</td>
                <td><span className="course-badge">{student.course}</span></td>
                <td>{student.phone}</td>
                <td>
                  <button
                    className="delete-button"
                    onClick={() => deleteStudent(student.id)}
                    aria-label={`Delete ${student.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="6" className="empty-state">
                  {students.length === 0
                    ? "No students registered yet."
                    : "No matching students found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>

    <footer className="footer">
      © 2026 EduRegister. Student Management System.
    </footer>
  </main>
</div>

);
}

export default App;