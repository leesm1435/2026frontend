import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

function FruitsUpdate() {
  const navigate = useNavigate();
  const { num } = useParams();
  const [form, setForm] = useState({
    name: '',
    price: '',
    color: '',
    country: ''
  });

  useEffect(() => {
    axios
      .get(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/fruits/${num}`)
      .then((res) => {
        console.log('서버 응답 값 : ', res.data);
        setForm(res.data);
      })
      .catch(err => console.log('조회 오류 : ',err));
  },[num]);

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
      .put(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/fruits/${num}`, {
        name:form.name,
        price:form.price,
        color:form.color,
        country:form.country
      })
      .then(() => {
        alert('수정완료');
        navigate('/fruits');
      })
      .catch(err => console.log('수정 실패', err));
  }


  return (
    <section>
      <h2>fruits테이블 DB수정을 위한 페이지</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='num'>코드번호 : </label>
          <input type='text' name='num' id='num' value={form.num} onChange={handleChange} readOnly/>
        </div>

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

        <button type='submit' className='btn insert_btn'>수정하기</button>
      </form>
    </section>
  )
}

export default FruitsUpdate