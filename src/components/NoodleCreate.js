
import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

function NoodleCreate() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    kind: '',
    price: '',
    e_date: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/noodle`, form)
      .then(() => {
        alert('등록 성공');
        navigate('/noodle');
      })
      .catch(err => console.log(err));
  }

  return (
    <section>
      <h2>noodle테이블 DB입력을 위한 페이지</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='name'>상품명 : </label>
          <input
            type='text'
            name='name'
            id='name'
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='company'>회사 : </label>
          <input
            type='text'
            name='company'
            id='company'
            value={form.company}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='kind'>종류 : </label>
          <input
            type='text'
            name='kind'
            id='kind'
            value={form.kind}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='price'>가격 : </label>
          <input
            type='number'
            name='price'
            id='price'
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='e_date'>유통기한 : </label>
          <input
            type='text'
            name='e_date'
            id='e_date'
            value={form.e_date}
            onChange={handleChange}
            required
          />
        </div>

        <button type='submit' className='btn insert_btn'>
          등록하기
        </button>
      </form>
    </section>
  )
}

export default NoodleCreate
