import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

function FruitsCreate() {
  const [form, setForm] = useState({
    name: '',
    price: '',
    color: '',
    country: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:value
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/fruits`, form)
      .then(() => {
        alert('등록 성공');
        navigate('/fruits');
      })
      .catch(err => console.log(err));
  }

  return (
    <section>
      <h2>fruits테이블 DB입력을 위한 페이지</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='name'>과일명 : </label>
          <input type='text' name='name' id='name' value={form.name} onChange={handleChange} required/>
        </div>

        <div>
          <label htmlFor='price'>가격 : </label>
          <input type='number' name='price' id='price' value={form.price} onChange={handleChange} required />
        </div>

        <div>
          <label htmlFor='color'>색상 : </label>
          <input type='text' name='color' id='color' value={form.color} onChange={handleChange} required />
        </div>

        <div>
          <label htmlFor='country'>원산지 : </label>
          <input type='text' name='country' id='country' value={form.country} onChange={handleChange} required />
        </div>

        <button type='submit' className='btn insert_btn'>등록하기</button>
      </form>
    </section>
  )
}

export default FruitsCreate