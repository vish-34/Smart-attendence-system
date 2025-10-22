import { useState, useEffect, useRef } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

const Qrscanner = () => {
  const [studentId, setStudentId] = useState("");
  const [message, setMessage] = useState("");
  const scannerRef = useRef(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 });
    scannerRef.current = scanner;

    scanner.render(
      async (decodedText) => {
        if (!studentId) {
          setMessage("Please enter your Student ID first.");
          return;
        }

        try {
          const qrData = JSON.parse(decodedText);
          const res = await fetch("/api/attendance/attendance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              studentId,
              token: qrData,
            }),
          });
          const data = await res.json();

          setMessage(data.message || data.error);

          if (data.success && scannerRef.current) {
            alert("✅ Attendance marked successfully!");
            await scannerRef.current.clear();
          }
        } catch (err) {
          setMessage("Invalid QR data");
        }
      },
      (err) => console.log("Scan error:", err)
    );

    return () => scanner.clear().catch((err) => console.error(err));
  }, [studentId]);

  return (
    <div className="box">
      <h3>📱 Student View</h3>
      <input
        placeholder="Enter Student ID"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      />
      <div id="reader" style={{ width: "300px", margin: "20px auto" }}></div>
      <p>{message}</p>
    </div>
  );
};

export default Qrscanner;
