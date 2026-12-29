import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';


function Join2() {
  const [form, setForm] = useState({
    username:'',
    password:'',
    password2:'',
    tel: '',
    email:''
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();
  
  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:value
    }))
    setError('');
    setSuccess('');
  }

  const handleSubmit = async e => {
    e.preventDefault();

    // 비밀번호1, 비밀번호2 일치여부 확인
    if(form.password !== form.password2) {
      setError('비밀번호가 일치하지 않습니다. 다시 입력하세요.');
      return;
    }

    // backend서버 측에 post방식으로 데이터값을 전달
    // 성공시 내용
    try {
      await axios.post('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/register2', {
        username:form.username,
        password:form.password,
        tel:form.tel,
        email:form.email
      });
      setSuccess('회원가입이 완료되었습니다.');

      setForm({
        username:'',
        password:'',
        password2:'',
        tel: '',
        email:''
      })
      navigate('/login2');
    }

    // 실패시 내용
    catch(error) {
      setError(error.response?.data?.error || '회원가입 실패');
    }
  }

  const handleReset = (e) => {
    e.preventDefault();

    setForm({
      username:'',
      password:'',
      password2:'',
      tel: '',
      email:''
    });
    setError('');
    setSuccess('');
  }
  return (
    <section>
      <h2 className='title3'>Join2</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor='username'>아이디 : </label>
          <input 
            type='text'
            name='username'
            id='username'
            onChange={handleChange}
            value={form.username}
            placeholder='아이디를 입력하세요.'
            required
          />
        </p>

        <p>
          <label htmlFor='password'>패스워드 : </label>
          <input 
            type='password'
            name='password'
            id='password'
            onChange={handleChange}
            value={form.password}
            placeholder='패스워드를 입력하세요.'
            required
          />
        </p>

        <p>
          <label htmlFor='password2'>패스워드 확인 : </label>
          <input 
            type='password'
            name='password2'
            id='password2'
            onChange={handleChange}
            value={form.password2}
            placeholder='패스워드를 한 번 더 입력하세요.'
            required
          />
        </p>

        <p>
          <label htmlFor='tel'>연락처 : </label>
          <input
            type='tel'
            name='tel'
            id='tel'
            onChange={handleChange}
            value={form.tel}
            placeholder='전화번호를 입력하세요. 000-0000-0000'
            required
          />
        </p>

        <p>
          <label htmlFor='email'>이메일 주소 : </label>
          <input
            type='email'
            name='email'
            id='email'
            onChange={handleChange}
            value={form.email}
            placeholder='id@naver.com'
            required
          />
        </p>

        <p>
          <input type='submit' value='회원가입' />
          <input type='reset' value='가입취소' onClick={handleReset}/>
        </p>
        
        {error && 
          <p style={{color:'#f00'}}>{error}</p>
        }

        {success &&
          <p style={{color:'green'}}>{success}</p>
        }
      </form>
    </section>
  )
}

export default Join2  