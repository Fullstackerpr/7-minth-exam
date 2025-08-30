import { memo, useEffect } from 'react';
import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import StudentView from "@/components/student-view/StudentView";
import { useUser } from "@/api/hooks/useStudent";
import { NavLink } from "react-router-dom";

const Girls = () => {
  const { getUsers } = useUser();
  const { data } = getUsers();
  
  useEffect(() => {
    if (data) {
      console.log('All students data:', data);
      console.log('Gender values:', data.map(s => s.gender));
    }
  }, [data]);
  
  const girlsData = data?.filter(student => {
    const gender = student.gender?.toLowerCase() || '';
    return gender === 'female' || gender === 'ayol' || gender === 'girl' || gender === 'qiz' || gender === 'f';
  });

  useEffect(() => {
    if (girlsData) {
      console.log('Filtered girls data:', girlsData);
      console.log('Girls count:', girlsData.length);
    }
  }, [girlsData]);

  return (
    <div>
      <Box>
        <Title>Qizlar</Title>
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
          <p className="text-gray-600">Jami qizlar: {girlsData?.length || 0}</p>
          <p className="text-sm text-gray-500">API dan kelgan ma'lumotlar: {data?.length || 0}</p>
        </div>
        <StudentView data={girlsData}/>
      </Box>
    </div>
  );
};

export default memo(Girls);