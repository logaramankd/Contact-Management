import React, { useState } from 'react'
import axios from 'axios'
function ContactForm({ setContact, contact }) {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState('Interested')
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return alert('Name and Email are required');
    try {
      const res = await axios.post("http://localhost:5000/contacts", {
        name, company, email, phone, status,
      })
      console.log("response data : ",res.data)
      setContact([res.data, ...contact])
      setName('')
      setCompany('')
      setEmail('')
      setPhone('')
      setStatus('')
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-6" autoComplete='off'>
      <input type="text" placeholder='Name' className='bg-[#eff4ff] p-3 rounded w-full text-[#0c002b] outline-0' value={name} onChange={(e) => setName(e.target.value)} />
      <input type="text" placeholder='Company' className='bg-[#eff4ff] p-3 rounded w-full text-[#0c002b] outline-0' value={company} onChange={(e) => setCompany(e.target.value)} />
      <input type="email" placeholder='Email' className='bg-[#eff4ff] p-3 rounded w-full text-[#0c002b] outline-0' value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="tel" placeholder='phone' className='bg-[#eff4ff] p-3 rounded w-full text-[#0c002b] outline-0' value={phone} onChange={(e) => setPhone(e.target.value)} />
      {/* <input type="text" placeholder='status' /> */}
      <select className='bg-[#eff4ff] p-3 rounded w-full text-[#0c002b] outline-0 cursor-pointer' value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Interested">Interested</option>
        <option value="Follow-up">Follow-up</option>
        <option value="Closed">Closed</option>
      </select>
      <button type='submit' className='cursor-pointer text-white px-4 py-3 rounded hover:bg-[#001a52] bg-[#00277a] transition w-full mt-[10px]'>Submit</button>
    </form>
  )
}

export default ContactForm
