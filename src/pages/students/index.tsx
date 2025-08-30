import { memo, useEffect } from "react";
import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import StudentView from "@/components/student-view/StudentView";
import { useUser } from "@/api/hooks/useStudent";
import { NavLink } from "react-router-dom";

const Student = () => {
  const { getUsers } = useUser();
  const { data } = getUsers();

  // Debug: log all data to see gender values
  useEffect(() => {
    if (data) {
      console.log('All students data:', data);
      console.log('Gender values:', data.map(s => s.gender));
      
      // Count by gender
      const boysCount = data.filter(s => {
        const gender = s.gender?.toLowerCase() || '';
        return gender === 'male' || gender === 'erkak' || gender === 'boy' || gender === 'm';
      }).length;
      
      const girlsCount = data.filter(s => {
        const gender = s.gender?.toLowerCase() || '';
        return gender === 'female' || gender === 'ayol' || gender === 'girl' || gender === 'qiz' || gender === 'f';
      }).length;
      
      console.log('Boys count:', boysCount, 'Girls count:', girlsCount);
    }
  }, [data]);

  return (
    <div>
      <Box>
        <Title>Student</Title>
      </Box>
      <Box>
        <div className="flex gap-4 mb-4 border-b border-slate-200">
          <NavLink to={"/students"} className={({ isActive }) => isActive ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-2" : "text-gray-600 hover:text-blue-600"}>
            Barchasi
          </NavLink>
          <NavLink to={"/students/girls"} className={({ isActive }) => isActive ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-2" : "text-gray-600 hover:text-blue-600"}>
            Qizlar
          </NavLink>
          <NavLink to={"/students/boys"} className={({ isActive }) => isActive ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-2" : "text-gray-600 hover:text-blue-600"}>
            Bollar
          </NavLink>
        </div>
        <div className="mb-4">
          <p className="text-gray-600">Jami o'quvchilar: {data?.length || 0}</p>
          {data && (
            <div className="text-sm text-gray-500 mt-2">
              <p>Bollar: {data.filter(s => {
                const gender = s.gender?.toLowerCase() || '';
                return gender === 'male' || gender === 'erkak' || gender === 'boy' || gender === 'm';
              }).length}</p>
              <p>Qizlar: {data.filter(s => {
                const gender = s.gender?.toLowerCase() || '';
                return gender === 'female' || gender === 'ayol' || gender === 'girl' || gender === 'qiz' || gender === 'f';
              }).length}</p>
            </div>
          )}
        </div>
        <StudentView data={data}/>
      </Box>
    </div>
  );
};

export default memo(Student);
