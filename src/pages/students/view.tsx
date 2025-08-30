import { memo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useUser } from '@/api/hooks/useStudent'
import Box from '@/components/ui/Box'
import Title from '@/components/ui/Title'

const StudentViewPage = () => {
  const { id } = useParams()
  const numericId = Number(id)
  const { getUsersById } = useUser()
  const { data, isLoading, isError } = getUsersById(numericId)

  return (
    <div>
      <Box>
        <Title>Student Details</Title>
      </Box>
      <Box>
        {isLoading && <p>Loading...</p>}
        {isError && <p className="text-red-500">Failed to load student</p>}
        {data && (
          <div className="max-w-[600px] w-full border border-slate-200 rounded-xl p-4">
            <h3 className="text-xl font-semibold mb-2">{data.first_name} {data.last_name}</h3>
            <p className="mb-1"><b>Gender:</b> {data.gender}</p>
            <p className="mb-1"><b>Region:</b> {data.region}</p>
            <div className="mt-4">
              <Link className="text-blue-600" to="/students">Back to list</Link>
            </div>
          </div>
        )}
      </Box>
    </div>
  )
}

export default memo(StudentViewPage)

