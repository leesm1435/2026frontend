import axios from 'axios';
import React, { useContext, useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import AlterContext from './AlterContext';

function Login() {
  // 1. 싱태변수 산언
  const [form, setForm] = useState({
    username:'', //아이디 저장을 위한 변수
    password:'' //패스워드 저장을 위한 변수
  });
  const { setLoginCount } = useContext(AlterContext);

  const [error, setError] = useState(''); //에러 출력을 위한 변수

  const loadData = () => {
    axios
      .get("https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/login") // 해당주소로 요청한 json데이터 파일을 db에서 가져옵니다.
      .then((res) => {
        // 성공시 내용 작성
        setLoginCount(res.data.count ?? res.data.length ?? 0);
      })
      .catch((err) => console.log(err)); // 살패시 내용 작성
  };

  // 3. 데이터를 한번만 요청하여 받는다. useEffect
  useEffect(() => {
    loadData(); // 비동기 방식으로 함수를 실행
  }, []);

  const navigate = useNavigate();
  // 2. 폼 내용 입력시 발생되는 함수
  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:value
    }));
    setError('');
  };

  // 3. 로그인 버튼 클릭시 실행되는 함수
  const handleSubmit = async e => {
    e.preventDefault();

    // 성공시 실행할 내용
    try {
      const res = await axios.post('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/login', form);

      // 사용자 인증이 끝나면 '토큰' 발급
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', form.username);
      alert('로그인 성공');
      navigate('/');
    }

    // 실패시 실행할 내용
    catch(error) {
      setError('로그인 실패 : 아이디와 패스워드를 다시 입력하세요.');
    }
  };
  
  return (
    <section>
      <h2 className='title3'>로그인 폼(form) 구현</h2>

      <form className='loginform' onSubmit={handleSubmit}>
        <p>
          <label htmlFor='username'>아이디 : </label>
          <input 
            type='text'
            id='username'
            name='username'
            placeholder='아이디를 입력하세요'
            value={form.username}
            onChange={handleChange}
            required
          />
        </p>

        <p>
          <label htmlFor='password'>패스워드 : </label>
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
          <input 
            type='submit'
            value='로그인'
            className='btn login_btn'
          />          
        </p>

        {/* 로그인 실패시 출력 */}
        {error && (<p style={{ color: '#f00' }}>{error}</p>)}

        <p className='findjoinbox'>
          <Link to='/id_search'>아이디 찾기</Link>&#10072;
          <Link to='/pw_search'>패스워드 찾기</Link>&#10072;
          <Link to='/register'>회원가입</Link>
        </p>

        {/* 카카오 로그인 api서비스 */}

      </form>

      <dl>
        <dt>* 로그인 폼 전체 구성</dt>
        <dd>1. 프론트엔드(React) : 로그인 폼 작성, 고르인 버튼 클릭시 서버에 인증 요청하기</dd>
        <dd>2. 백엔드(Node.j + Express) : 로그인 처리, JWT토큰 발급하기</dd>
        <dd>3. DB(MySql) : DB 입력/출력하기</dd>
        <dd>4. 보안 : 비밀번호는 bycrypt로 암호화되어 저장, JWT로 인증을 유지함.</dd>
      </dl>

      <dl>
        <dt>1. DB 테이블 설계(users)</dt>
        <dd>
          CREATE TABLE users ( <br />
            id INT AUTO_INCREMENT PRIMARY KEY, <br />
            username VARCHAR(100) UNIQUE KEY NOT NULL, <br />
            password VARCHAR(255) NOT NULL, <br />
            datetime TIMESTAMP NOT NULL default CURRENT_TIMESTAMP <br />
          )
        </dd>

        <dt>2. 데이터 입력 테스트, 회원 정보 입력하기(INSERT INTO)</dt>
        <dd>
          INSERT INTO users (username, password) values  <br />
            ('aaaaa', '1234'), <br />
            ('bbbbb', '1234'), <br />
            ('ccccc', '1234'), <br />
            ('ddddd', '1234') <br />
        </dd>

        <dt>3. UI화면 설계 - 로그인/회원가입 폼 구현</dt>
        
      </dl>
    </section>
  )
}

export default Login