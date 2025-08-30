import { useUser } from "@/api/hooks/useStudent";
import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import { REGIONS } from "@/static";
import { memo, useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/lib";
import { clearEditingStudent } from "@/lib/studentEditSlice";

const initialState = {
  first_name: "",
  last_name: "",
  gender: "",
  region: "",
};

const CreateStudent = () => {
  const [form, setForm] = useState(initialState);

  const { createUser, updateUser, getUsersById } = useUser();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const editingStudentId = useSelector((state: RootState) => state.studentEdit.editingStudentId);

  const { data: editingStudent } = getUsersById(editingStudentId as number, { enabled: Boolean(editingStudentId) } as any);

  useEffect(() => {
    if (editingStudentId && editingStudent) {
      setForm({
        first_name: editingStudent.first_name,
        last_name: editingStudent.last_name,
        gender: editingStudent.gender,
        region: editingStudent.region,
      });
    }
  }, [editingStudentId, editingStudent]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newUser = { ...form };

    if (editingStudentId) {
      updateUser.mutate(
        { id: editingStudentId, data: newUser },
        {
          onSuccess: () => {
            setForm(initialState);
            dispatch(clearEditingStudent());
            navigate(`/students/${editingStudentId}`);
          },
        }
      );
    } else {
      createUser.mutate(newUser, {
        onSuccess: () => {
          setForm(initialState);
          navigate("/students");
        },
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <Box>
        <Title>Manage Student</Title>
      </Box>
      <Box>
        <div className="max-w-[600px] w-full">
          <Title className="mb-3">Create</Title>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="first_name"
              className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
              placeholder="first name"
              value={form.first_name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="last_name"
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
              placeholder="last name"
              value={form.last_name}
              onChange={handleChange}
            />
            <select
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="" disabled>
                Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <select
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
              name="region"
              value={form.region}
              onChange={handleChange}
            >
              <option value="" disabled>
                Region
              </option>
              {REGIONS.map((region: any) => (
                <option key={region} value={region.toLowerCase()}>
                  {region}
                </option>
              ))}
            </select>
            <button className="w-full rounded-xl h-10 mb-3 bg-blue-500 text-white">
              Submit
            </button>
          </form>
        </div>
      </Box>
    </div>
  );
};

export default memo(CreateStudent);
