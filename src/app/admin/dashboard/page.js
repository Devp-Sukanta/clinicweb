import React from 'react'
import PageComponents from './PageComponents'
import ProtectedRoute from '@/contexts/ProtectedRoute'
// import PrivateRoute from '@/contexts/PrivateRoute'

function page() {
  return (
    <div>
      {/* <PrivateRoute>
      </PrivateRoute> */}
      <ProtectedRoute allowedTypes={["Admin"]}>
        <PageComponents />
      </ProtectedRoute>
    </div>
  )
}

export default page