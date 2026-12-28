  import axios from 'axios'
  import React, { useEffect, useState } from 'react'
  import { useNavigate, useParams } from 'react-router'

  // 1. 상태변수 선언
  function GoodsUpdate() {
    const {g_code} =useParams(); //backend에서 받아온 파라미터값
    const [form, setForm] = useState({
      g_code:'',
      g_name:'',
      g_cost:''
    });

    // navigate 객체 생성
    const navigate = useNavigate();

  // 2. 사용자가 선택한 데이터를 backend에서 조회하여 가져옴
  useEffect(() => {
    axios
      .get(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/goods/${g_code}`)
      
      // 데이터 로딩 성공
      .then((res) => {
        console.log('서버 응답 값 : ', res.data);

        // 배열
        if(Array.isArray(res.data)) {
          setForm(res.data[0]);
        } else {
          setForm (res.data);
        }
      })

      // 데이터 로딩 실패시
      .catch(err => console.log('조회 오류 : ', err));
  },[g_code]);

  // 3. 사용자가 입력폼에 입력을 하면 지정되는 함수
    const handleChange = (e) => {
      const {name, value} = e.target;

      setForm({
        ...form,
        [name]:value
      });
    }
  // 4. 사용자가 '수정학'버튼 클릭시 해당 값을 backend에 넘기기 위한 함수
    const handleSubmit = (e) => {
      e.preventDefault();

      axios
        .put(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/goods/${g_code}`, {
          g_name:form.g_name,
          g_cost:form.g_cost
        })
        .then(() => {
          alert('상품정보 수정 완료');
          navigate('/goods');
        })
        .catch(err => console.log('수정 실패', err));
    }

    return (
      <section>
        <h2>Goods 데이터 수정 페이지</h2>
        <form onSubmit={handleSubmit}>
          <p>
            <label htmlFor='g_code'>코드번호 : </label>
            <input type='text' name='g_code' id='g_code' value={form.g_code} readOnly></input>
          </p>

          <p>
            <label htmlFor='g_name'>상품명 : </label>
            <input type='text' name='g_name' id='g_name' value={form.g_name} required onChange={handleChange}></input>
          </p>

          <p>
            <label htmlFor='g_cost'>가격 : </label>
            <input type='number' name='g_cost' id='g_cost' value={form.g_cost} required onChange={handleChange}></input>
          </p>

          <button type='submit'>수정하기</button>
        </form>
      </section>
    )
  }

  export default GoodsUpdate
