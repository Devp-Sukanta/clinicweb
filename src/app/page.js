import Footer from '@/components/Footer'
import About from '@/components/Home/About'
import AppointmentBooking from '@/components/Home/AppointmentBooking'
import Blogs from '@/components/Home/Blogs'
import Doctors from '@/components/Home/Doctors'
import Faqs from '@/components/Home/Faqs'
import HealthcaHero from '@/components/Home/Hero'
import MergedHero from '@/components/Home/MargedHero'
import MedicalServices from '@/components/Home/Medicalservices'
import ProcessSection from '@/components/Home/ProcessSection'
import React from 'react'

function page() {
  return (
    <div>
      <MergedHero/>
      <About/>
      <MedicalServices/>
      <ProcessSection/>
      <AppointmentBooking/>
      <Doctors/>
      <Faqs/>
      <Blogs/>
      <Footer/>
    </div>
  )
}

export default page