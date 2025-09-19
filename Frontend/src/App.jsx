import React, { useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
function App() {
  const [contact, setContact] = useState([])
  return (
    <div className="p-8 max-w-[1440px] mx-auto grid grid-cols-3 gap-[70px]">

      <div className='col-span-1 space-y-4 '>
        <h1 className="text-[32px] font-bold mb-10 text-[#00277a]">Contact Management</h1>
        <ContactForm setContact={setContact} contact={contact} />
      </div>
      <div className="col-span-2">
        <ContactList setContact={setContact} contact={contact} />
      </div>

    </div>
  )
}

export default App
