
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

function NoodleUpdate() {
  const navigate = useNavigate();
  const { num } = useParams();

  const [form, setForm] = useState({
    num: '',
    name: '',
    company: '',
    kind: '',
    price: '',
    e_date: ''
  });

  useEffect(() => {
    axios
      .get(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/noodle/${num}`)
      .then((res) => {
        console.log('서버 응답 값 : ', res.data);
        setForm(res.data);
      })
      .catch(err => console.log('조회 오류 : ', err));
  }, [num]);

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
      .put(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/noodle/${num}`, {
        name: form.name,
        company: form.company,
        kind: form.kind,
        price: form.price,
        e_date: form.e_date
      })
      .then(() => {
        alert('수정완료');
        navigate('/noodle');
      })
      .catch(err => console.log('수정 실패', err));
  }

  return (
    <section>
      <h2>noodle테이블 DB수정을 위한 페이지</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='num'>코드번호 : </label>
          <input
            type='text'
            name='num'
            id='num'
            value={form.num}
            readOnly
          />
        </div>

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
            value={form.e_date ? form.e_date.substring(0, 10) : ''}
            onChange={handleChange}
            required
          />
        </div>

        <button type='submit' className='btn insert_btn'>
          수정하기
        </button>
      </form>
    </section>
  )
}

export default NoodleUpdate
