const express = require("express");
const router = express.Router();
const {
  startClass,
  getQR,
  markAttendance,
  viewAttendance,
} = require("../controllers/attendanceController");

// Teacher routes
router.post("/start-class/:classId", startClass); 
router.get("/qr/:classId", getQR); 

// Student route
router.post("/attendance", markAttendance); 

// Teacher view attendance
router.get("/attendance/:classId", viewAttendance); 

module.exports = router;
