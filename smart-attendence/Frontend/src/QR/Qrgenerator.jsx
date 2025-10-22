import { useState, useEffect } from "react";
import QRCode from "react-qr-code";

const BACKEND_URL = "http://localhost:5000";

const Qrgenerator = () => {
  const [inputClassId, setInputClassId] = useState("");
  const [classId, setClassId] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [className, setClassName] = useState("");
  const [started, setStarted] = useState(false);

  const startClass = async () => {
    if (!inputClassId.trim()) return alert("Please enter a valid Class ID");

    try {
      await fetch(`${BACKEND_URL}/api/attendance/start-class/${inputClassId}`, {
        method: "POST",
      });
      setClassId(inputClassId);
      setStarted(true);
    } catch (err) {
      console.error("Failed to start class:", err);
    }
  };

  useEffect(() => {
    if (!started || !classId) return;

    const fetchQR = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/attendance/qr/${classId}`);
        if (!res.ok) throw new Error("Failed to fetch QR");
        const data = await res.json();
        setClassName(data.className || "");
        setQrValue(JSON.stringify(data));
      } catch (err) {
        console.error("Error fetching QR:", err);
      }
    };

    fetchQR();
    const interval = setInterval(fetchQR, 10000);
    return () => clearInterval(interval);
  }, [started, classId]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 p-4">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl shadow-2xl p-10 w-full max-w-md text-center animate-fadeIn">
        {!started ? (
          <>
            <h1 className="text-3xl font-extrabold text-white mb-6">
              Start Your Class
            </h1>
            <input
              type="text"
              placeholder="Class ID"
              value={inputClassId}
              onChange={(e) => setInputClassId(e.target.value)}
              className="w-full p-3 mb-4 rounded-xl border-2 border-white/40 placeholder-white/60 text-white bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
            />
            <button
              onClick={startClass}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 transform transition"
            >
              Start Class
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-6">
              Teacher View
            </h2>
            <p className="text-white mb-4 text-lg">
              {className} ({classId})
            </p>
            <div className="bg-white p-6 rounded-2xl inline-block shadow-xl">
              {qrValue ? <QRCode value={qrValue} size={180} /> : <p>Loading QR...</p>}
            </div>
            <p className="mt-4 text-white/80 italic">
              QR automatically refreshes every 10s
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Qrgenerator;
