const crypto = require("crypto");

const HMAC_SECRET = process.env.HMAC_SECRET || "supersecretkey";

// Temporary data (can later move to DB)
const classes = {
  math101: { name: "Mathematics 101", students: ["stu001", "stu002", "stu003"] },
  cs102: { name: "Computer Science 102", students: ["stu004", "stu005", "stu006","vishal"] },
};

let classSessions = {};
let attendanceRecords = {};

// Helpers
function generateNonce() {
  return crypto.randomBytes(4).toString("hex");
}

function generateSignedToken(classId, sessionId) {
  const nonce = generateNonce();
  const expires = Date.now() + 10000; // 10s
  const payload = `${classId}|${sessionId}|${nonce}|${expires}`;
  const sig = crypto.createHmac("sha256", HMAC_SECRET).update(payload).digest("hex");
  return { classId, sessionId, nonce, expires, sig };
}

function verifySignedToken(tokenData, expectedClassId, expectedSessionId) {
  if (!tokenData) return false;
  const { classId, sessionId, nonce, expires, sig } = tokenData;
  if (!classId || !sessionId || !nonce || !expires || !sig) return false;
  if (classId !== expectedClassId || sessionId !== expectedSessionId) return false;
  if (Date.now() > expires) return false;
  const payload = `${classId}|${sessionId}|${nonce}|${expires}`;
  const expectedSig = crypto.createHmac("sha256", HMAC_SECRET).update(payload).digest("hex");
  return sig === expectedSig;
}

// Controllers
exports.startClass = (req, res) => {
  const { classId } = req.params;
  const classData = classes[classId];
  if (!classData) return res.status(400).json({ error: "Class not found" });

  const sessionId = crypto.randomBytes(4).toString("hex");
  const tokenData = generateSignedToken(classId, sessionId);

  classSessions[classId] = {
    sessionId,
    currentTokenData: tokenData,
    scannedStudents: [],
  };

  attendanceRecords[classId] = [];
  res.json({ classId, className: classData.name, ...tokenData });
};

exports.getQR = (req, res) => {
  const { classId } = req.params;
  const session = classSessions[classId];
  if (!session) return res.status(404).json({ error: "Class not active" });

  if (!verifySignedToken(session.currentTokenData, classId, session.sessionId)) {
    session.currentTokenData = generateSignedToken(classId, session.sessionId);
  }

  res.json(session.currentTokenData);
};

exports.markAttendance = (req, res) => {
  const { studentId, token } = req.body;
  if (!studentId || !token) return res.status(400).json({ error: "Missing fields" });

  const classId = token.classId;
  const session = classSessions[classId];
  const classData = classes[classId];

  if (!classData) return res.status(404).json({ error: "Class not found" });
  if (!session) return res.status(400).json({ error: "Class not active" });
  if (!classData.students.includes(studentId))
    return res.status(403).json({ error: "Student not enrolled" });
  if (!verifySignedToken(token, classId, session.sessionId))
    return res.status(400).json({ error: "Invalid/Expired QR or Cross-class/session attempt" });
  if (session.scannedStudents.includes(studentId))
    return res.status(409).json({ error: "Student has already scanned QR for this session" });

  session.scannedStudents.push(studentId);
  attendanceRecords[classId].push({ studentId, timestamp: new Date() });

  res.json({ success: true, message: "Attendance marked ✅" });
};

exports.viewAttendance = (req, res) => {
  const { classId } = req.params;
  res.json({ classId, records: attendanceRecords[classId] || [] });
};
