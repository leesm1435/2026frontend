import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

function GoodsCreate() {
  // 1. 상태값을 관리하기 위한 함수
  const [form, setForm] = useState({
    g_code:'',
    g_name:'',
    g_cost:''
  });

  const navigate = useNavigate();

  // 2. 사용자가 값을 입력박스에 입력을 하면 발생되는 함수
  const handleChange = (e) => {
    setForm({
      ...form, // 기존 배열값에 새로운 값을 추가합니다.
      [e.target.name]:e.target.value
    });
  }

  // 3. 사용자가 '등록하기'버튼 클릭시 호출되는 함수
  const handleSubmit = (e) => {
    e.preventDefault(); // 새로고침 막기

    // 비동기함수로 backend에 자료를 넘겨서 답장을 받습니다.
      axios
      .post(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/goods`, form)
      .then(() => {
        alert('상품 등록 성공');
        navigate('/goods'); //상품 등록페이지로 이동하기

      })
      .catch(err => console.log(err));
  }

  return (
    <section>
      <h2>Goods DB입력을 위한 페이지</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor='g_code'>상품코드 : </label>
          <input type='text' name='g_code' id='g_code' value={form.g_code} onChange={handleChange} required/>
        </p>
        
        <p>
        <label htmlFor='g_name'>상품명 : </label>
        <input type='text' name='g_name' id='g_name' value={form.g_name} onChange={handleChange} required />
        </p>

        <p>
        <label htmlFor='g_cost'>상품가격 : </label>
        <input type='number' name='g_cost' id='g_cost' value={form.g_cost} onChange={handleChange} required />
        </p>

        <button type='submit' className='btn insert_btn'>등록하기</button>
      </form>
    </section>
  )
}

export default GoodsCreate