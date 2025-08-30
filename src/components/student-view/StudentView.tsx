import { memo } from "react";
import { SquarePen, Trash } from "lucide-react";
import type { IUser } from "@/types";
import { useUser } from "@/api/hooks/useStudent";
import { useDispatch } from "react-redux";
import { setEditingStudentId } from "@/lib/studentEditSlice";
import { useNavigate } from "react-router-dom";

interface Props {
  data?: IUser[];
}

const StudentView = ({ data }: Props) => {
  const { deleteUser } = useUser();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-3">
      {data?.map((item) => (
        <div key={item.id}>
          <div className="border border-slate-200 p-4 rounded-xl text-center">
            <div className="relative">
              <div className="size-20 rounded-full grid place-items-center bg-slate-200 mx-auto">
                <span className="text-4xl font-bold text-slate-400">
                  {item.first_name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="absolute top-0 right-0 flex flex-col gap-3">
                <button
                  onClick={() => deleteUser.mutate(item.id)}
                  className="cursor-pointer"
                >
                  <Trash className="size-5 text-red-500" />
                </button>
                <button
                  onClick={() => {
                    dispatch(setEditingStudentId(item.id));
                    navigate("/create-student");
                  }}
                  className="cursor-pointer"
                >
                  <SquarePen className="size-5 text-green-600" />
                </button>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-bold">{item.first_name}</h3>
              <p>{item.region}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default memo(StudentView);
