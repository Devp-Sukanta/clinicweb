import React from 'react'
import PageComponents from './PageComponents'
import PrivateRoute from '@/contexts/PrivateRoute'

function page() {
  return (
    <div>
      <PrivateRoute>
        <PageComponents />
      </PrivateRoute>
    </div>
  )
}

export default page