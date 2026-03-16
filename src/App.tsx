import { useState, useRef } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

interface FeedbackData {
  StudentName: string;
  StudentID: string;
  BookTitle: string;
  Author: string;
  Reason: string;
}

function App() {
  // Controlled Form State
  const [studentName, setStudentName] = useState<string>("");
  const [studentID, setStudentID] = useState<string>("");
  const [bookTitle, setBookTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

  // Uncontrolled Form Refs
  const studentNameRef = useRef<HTMLInputElement>(null);
  const studentIDRef = useRef<HTMLInputElement>(null);
  const bookTitleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);

  // Controlled Submit
  const handleControlledSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: FeedbackData = { StudentName: studentName, StudentID: studentID, BookTitle: bookTitle, Author: author, Reason: reason };
    setSubmittedData(data);
    setStudentName(""); setStudentID(""); setBookTitle(""); setAuthor(""); setReason("");
  };

  // Uncontrolled Submit
  const handleUncontrolledSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (studentNameRef.current && studentIDRef.current && bookTitleRef.current && authorRef.current && reasonRef.current) {
      const data: FeedbackData = {
        StudentName: studentNameRef.current.value,
        StudentID: studentIDRef.current.value,
        BookTitle: bookTitleRef.current.value,
        Author: authorRef.current.value,
        Reason: reasonRef.current.value,
      };
      console.log("Uncontrolled Form Data:", data);
      alert("Check the console for submitted data.");
    }
  };

  return (
    <Router>

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div
              style={{
                minHeight: "100vh",
                background: "linear-gradient(to bottom, #6666a8, #c4d0e0)",
                color: "white",
                fontFamily: "Arial, Helvetica, sans-serif",
                textAlign: "center",
                padding: "40px",
              }}
            >
              <h1>Library Book Request Form</h1>

              <div className="row">
                {/* Controlled Form */}
                <div className="col-lg-6 mb-5">
                  <h2>Controlled Form</h2>
                  <form onSubmit={handleControlledSubmit}>
                    <div>
                      <label>Student Name:</label><br />
                      <input type="text" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
                    </div>
                    <div>
                      <label>Student ID:</label><br />
                      <input type="text" value={studentID} onChange={(e) => setStudentID(e.target.value)} />
                    </div>
                    <div>
                      <label>Book Title:</label><br />
                      <input type="text" value={bookTitle} onChange={(e) => setBookTitle(e.target.value)} />
                    </div>
                    <div>
                      <label>Author:</label><br />
                      <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
                    </div>
                    <div>
                      <label>Reason:</label><br />
                      <textarea value={reason} onChange={(e) => setReason(e.target.value)} />
                    </div>
                    <br />
                    <button type="submit">Submit Controlled Form</button>
                  </form>

                  {submittedData && (
                    <div style={{ marginTop: "30px" }}>
                      <h3>Submitted Data:</h3>
                      <p><b>Student Name:</b> {submittedData.StudentName}</p>
                      <p><b>Student ID:</b> {submittedData.StudentID}</p>
                      <p><b>Book Title:</b> {submittedData.BookTitle}</p>
                      <p><b>Author:</b> {submittedData.Author}</p>
                      <p><b>Reason:</b> {submittedData.Reason}</p>
                    </div>
                  )}
                </div>
                <hr />

                {/* Uncontrolled Form */}
                <div className="col-lg-6 mb-5">
                  <h2>Uncontrolled Form</h2>
                  <form onSubmit={handleUncontrolledSubmit}>
                    <div>
                      <label>Student Name:</label><br />
                      <input type="text" ref={studentNameRef} />
                    </div>
                    <div>
                      <label>Student ID:</label><br />
                      <input type="text" ref={studentIDRef} />
                    </div>
                    <div>
                      <label>Book Title:</label><br />
                      <input type="text" ref={bookTitleRef} />
                    </div>
                    <div>
                      <label>Author:</label><br />
                      <input type="text" ref={authorRef} />
                    </div>
                    <div>
                      <label>Reason:</label><br />
                      <textarea ref={reasonRef}></textarea>
                    </div>
                    <br />
                    <button type="submit">Submit Uncontrolled Form</button>
                  </form>
                </div>
              </div>
            </div>
          }
        />

        {/* Redirect unknown paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
