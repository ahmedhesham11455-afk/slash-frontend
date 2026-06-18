import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Checkout from "./pages/Checkout";
import Packages from "./pages/Packages";
import PackageDetails from "./pages/PackageDetails";
import StudentProfile from "./pages/StudentProfile";
import StudentRedeem from "./pages/StudentRedeem";
import StudentCourses from "./pages/StudentCourses";
import StudentExams from "./pages/StudentExams";
import StudentAssignments from "./pages/StudentAssignments";
import StudentPayments from "./pages/StudentPayments";
import StudentLogout from "./pages/StudentLogout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminSubjects from "./pages/AdminSubjects";
import Subjects from "./pages/Subjects";
import Teachers from "./pages/Teachers";
import SubjectCourses from "./pages/SubjectCourses";
import TeacherCourses from "./pages/TeacherCourses";
import AdminCourses from "./pages/AdminCourses";
import AdminPackages from "./pages/AdminPackages";
import AdminTeachers from "./pages/AdminTeachers";
import AdminStudents from "./pages/AdminStudents";
import AdminCodes from "./pages/AdminCodes";
import AdminPayments from "./pages/AdminPayments";
import AdminEarnings from "./pages/AdminEarnings";
import AdminContent from "./pages/AdminContent";
import AdminStudentsAdvanced from "./pages/AdminStudentsAdvanced";


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* الصفحات العامة */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/package/:packageId" element={<PackageDetails />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/subject/:subjectId" element={<SubjectCourses />} />
        <Route path="/teacher/:teacherId" element={<TeacherCourses />} />
        

        {/* لوحة تحكم الطالب */}
        <Route path="/dashboard/student/profile" element={<StudentProfile />} />
        <Route path="/dashboard/student/redeem" element={<StudentRedeem />} />
        <Route path="/dashboard/student/courses" element={<StudentCourses />} />
        <Route path="/dashboard/student/exams" element={<StudentExams />} />
        <Route path="/dashboard/student/assignments" element={<StudentAssignments />} />
        <Route path="/dashboard/student/payments" element={<StudentPayments />} />
        <Route path="/dashboard/student/logout" element={<StudentLogout />} />

        {/* لوحة تحكم الإدارة */}
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/admin/subjects" element={<AdminSubjects />} />
        <Route path="/dashboard/admin/courses" element={<AdminCourses />} />
        <Route path="/dashboard/admin/packages" element={<AdminPackages />} />
        <Route path="/dashboard/admin/teachers" element={<AdminTeachers />} />
        <Route path="/dashboard/admin/students" element={<AdminStudents />} />
        <Route path="/dashboard/admin/codes" element={<AdminCodes />} />
        <Route path="/dashboard/admin/payments" element={<AdminPayments />} />
        <Route path="/dashboard/admin/earnings" element={<AdminEarnings />} />
        <Route path="/dashboard/admin/content" element={<AdminContent />} />
        <Route path="/dashboard/admin/students-advanced" element={<AdminStudentsAdvanced />} />







      </Routes>
    </BrowserRouter>
  );
}

export default App;