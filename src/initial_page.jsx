import React, { useState } from 'react';
import './ini.css';
import { setData } from './auth';
import { useNavigate } from 'react-router-dom';

const Initial = () => {
  const [values, setValues] = useState({
    name: '',
    date: '',
    location: '',
    description: '',
  });
  const nav = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setData(values)

    console.log(values)
    nav('/img')
    
  };

  return (
    <div className='img'>
      <div className='sec'>
        <div className='heads'>
          <h1>Case Intake & Scene Details</h1>
          <p>Every fact matters — capture the truth from the very start.</p>
        </div>
        <div className='forms'>
          <h2>Case Details:</h2>
          <form onSubmit={handleSubmit}>
            <div className='form-group'>
              <label htmlFor='caseName'>Case Name</label>
              <input
                type='text'
                id='caseName'
                placeholder='Enter the case name'
                name='name'
                value={values.name}
                onChange={handleChange}
              />
            </div>
            <div className='form-group'>
              <label htmlFor='date'>Date</label>
              <input
                type='text'
                id='date'
                placeholder='Enter the date'
                name='date'
                value={values.date}
                onChange={handleChange}
              />
            </div>
            <div className='form-group'>
              <label htmlFor='location'>Location</label>
              <input
                type='text'
                id='location'
                placeholder='Enter the location'
                name='location'
                value={values.location}
                onChange={handleChange}
              />
            </div>
            <div className='form-group'>
              <label htmlFor='description'>Description</label>
              <textarea
                id='description'
                placeholder='Enter the description'
                name='description'
                value={values.description}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type='submit'>Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Initial;
