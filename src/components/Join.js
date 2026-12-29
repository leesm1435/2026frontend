import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

function Join() {
  // 1. 상태변수 선언
  const [form, setForm] = useState({
    username:'', //아이디
    password:'', //패스워드
    confirmpassword:'' //패스워드 확인
  });

  //에러시 출력을 위한 변수
  const [error, setError] = useState(''); 

  //성공시 출력을 위한 변수
  const [success, setSuccess] = useState(''); 
  const navigate = useNavigate();

  // 2. 입력폼에서 사용자가 입력한 내용을 변수에 저장하기
  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:value  
    }))
    setError(''); //에러 초기화
    setSuccess(''); //성공 초기화
  }

  // 3. '가입하기' 버튼 클릭시 유효성 검사를  하여 모든 내용을 서버로 전송하게 하기
  const handleSubmit = async e => {
    e.preventDefault(); // 새로고침 방지

    if(!form.username.trim()) { //아이디가 없다면
      setError('아이디를 입력하세요');
      return;
    }

    if(!form.password || form.password.length < 4) { // 비밀번호 4자 이상으로 작성하게
      setError('비밀번호는 4자 이상으로 입력하세요');
      return;
    }

    if(form.password !== form.confirmpassword) {
      setError('비밀번호가 일치하지 않습니다. 다시 확인하세요.')
      return;
    }
    setError('');

    // 위 유효성 검사 3가지 모두 통과하면 
    // 백엔드 서버에 usernamem password를 넘긴다.
    try {
      await axios.post('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/register', {
        username:form.username,
        password:form.password
      });
      setSuccess('회원가입이 완료되었습니다.');

      // 전송이 끝나면 기존 값을 초기화합니다.
      setForm({
        username:'', //아이디 초기화
        password:'', //비밀번호 초기화
        confirmpassword:'' //비밀번호 확인 초기화
      })
      navigate('/login');
    }
    // 통신 실패시 아래 내용 출력
    catch(error){
      setError(error.response?.data?.error || '회원가입 실패');
    }
  }




  return (
    <section>
      <h2>회원가입</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor='username'>아이디</label>
          <input
            type='text'
            id='username'
            name='username'
            placeholder='아이디'
            value={form.username}
            onChange={handleChange}
            required
          />
        </p>
        
        <p>
          <label htmlFor='password'>패스워드</label>
          <input
            type='password'
            id='password'
            name='password'
            placeholder='패스워드'
            value={form.password}
            onChange={handleChange}
            required
          />
        </p>
        
        <p>
          <label htmlFor='confirmpassword'>패스워드 확인</label>
          <input
            type='password'
            id='confirmpassword'
            name='confirmpassword'
            placeholder='패스워드 확인'
            value={form.confirmpassword}
            onChange={handleChange}
            required
          />
        </p>

        <p>
          <button type='submit'>가입하기</button>
        </p>

        {/* 회원가입시 에러가 나면 빨강색을 문자 출력 */}
        {error&& <p style={{color:"#f00"}}>{error}</p>}

        {/* &&조건부 렌더링 공식 : 조건에 맞으면 실행 */}

        {/* 회원가입이 성공이면 초록색 문자로 출력 */}
        {success&& <p style={{color:'#15803D'}}>{success}</p>}
      </form>
    </section>
  )
}

export default Join