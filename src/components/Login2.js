import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import axios from 'axios'
import AlterContext from './AlterContext'
import '../css/Login2.css'


function Login2() {
  const [form, setForm] = useState({
    username:'',
    password:''
  });  
  
  const {setLogin2Count} = useContext(AlterContext);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  
  const loadData = () => {
    axios
      .get("https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/login2") // 해당주소로 요청한 json데이터 파일을 db에서 가져옵니다.
      .then((res) => {
        // 성공시 내용 작성
        setLogin2Count(res.data.count ?? res.data.length ?? 0);
      })
      .catch((err) => console.log(err)); // 살패시 내용 작성
  };

  // 3. 데이터를 한번만 요청하여 받는다. useEffect
  useEffect(() => {
    loadData(); // 비동기 방식으로 함수를 실행
  }, []);

  const handleChange = (e) => {
    const {name, value} = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:value
    }));
  }

  const handleSubmit = async e => {
    e.preventDefault();

    // 성공시
    try{
      const res = await axios.post('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/login2', form);

      // 사용자 인증이 끝나면 '토큰'값으로 저장
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', form.username);
      alert('로그인 성공');
      navigate('/');
    }

    // 실패시
    catch(error){
      setError('로그인 실패 : 아이디와 패스워드를 다시 확인하세요. ');
    }
  }
  return (
    <section className='Login2wrap'>
      <h2>Login2 - 로그인/회원가입 폼 구현</h2>
      <p>회원가입시 '아이디', '패스워드', '이메일주소', '연락처'까지 추가하여 구현하기</p>

      <form onSubmit={handleSubmit}>
        <h3>로그인</h3>
        <p>
          <label htmlFor='username'>아이디 : </label>
          <input 
            type='text'
            name='username'
            id='username'
            value={form.username}
            onChange={handleChange}
            placeholder='아이디를 입력하세요'
            className='input_text'
            required
          />
        </p>

        <p>
          <label htmlFor='password'>패스워드 : </label>
          <input 
            type='password'
            name='password'
            id='password'
            value={form.password}
            onChange={handleChange}
            className='input_text'
            placeholder='패스워드를 입력하세요'
            required
          />
        </p>

        <p>
          <input className='btn login_btn' type='submit' value='로그인' />
        </p>

        {error &&
          <p style={{color:'#f00'}}>{error}</p>
        }

        <p className='login2help'>
          아이디 찾기 | 비멀번호 찾기 | <Link to='/register2'>회원가입</Link>
        </p>
        
        <h3>간편가입</h3>
        <ul>
          <li><img src={`${process.env.PUBLIC_URL}/images/naver_login.png`} alt="네이버 로그인" /></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/kakao_login.png`} alt="카카오 로그인" /></li>
          <li><img src={`${process.env.PUBLIC_URL}/images/google_login.png`} alt="구글 로그인" /></li>
        </ul>

      </form>

      {/* 구현 프로세스 설명 */}
      <div className='explanation'>
        <p>카카오 로그인 버튼 url : https://developers.kakao.com/tool/resource/login</p>
        <p>네이버 로그인 버튼 url : https://developers.naver.com/docs/login/bi/bi.md</p>
        <p>구글 로그인 버튼 url : https://developers.google.com/identity/branding-guidelines</p>


        <h3>프론트엔드(React)에서 처리</h3>
        <p>1. 로그인 폼 양식을 작성하고, '회원가입'을 클릭하면 회원가입 페이지(join2)로 이동</p>
        <p>2. 회원 가입시 '아이디(username)', '비밀번호(password)', '전화번호(tel)', '이메일(email)주소'를 입력하여 '회원가입'을 할 수 있도록 한다.</p>
        <p>3. 사용자가 '아이디', '패스워드'를 입력하여 '로그인' 버튼 클릭시 서버측에 '인증요청'하여 로그인 처리하기</p>

        <h3>백엔드(Backend = Node.js + Express)에서 처리</h3>
        <ul>
          <li>1. 회원가입 폼에서 사용자가 입력한 username, password, tel, email 주소 값을 받아서 검사하고, 이상이 없으면 db에 입력하여 '가입완료' 처리를 힌다.</li>
          <li>2. 로그인 폼에서 사용자가 입력한 username, password를 받아서 db조회하여 일치하는지 여부에 따라 로그인 처리를 하고 JWT토큰을 발급힙니다.</li>
          <li>3. 데이터베에스(MYSQL) : 사용자 정보를 저장/조회</li>
          <li>4. 보안 : 비밀번호는 bcrypt로 암호화, JWT로 인증을 유지합니다.</li>
        </ul>

        <h3>용어 설명</h3>
        <ul>
          <li>express : 웹 서버 프레임워크</li>
          <li>cors : 크로스 도메인 요청을 허용</li>
          <li>mysql : MySQL 데이터베이스 연결을 위한 라이브러리(npm i mysql)</li>
          <li>bcrypt : 사용자가 입력한 패스워드를 해시 처리(npm i bcrypt)</li>
          <li>JsonWebToken : JWT 토큰 생성 및 검증(npm i jsonwebtoken)</li>
          <li>app : Express 앱 객체 생성</li>
          <li>port : 서버가 열릴 포트 번호(통화하기 위한 상대방 전화번호와 같다.)</li>
          <li>SECRET_KEY : JWT 서명 시 사용할 비밀 키</li>
          <li>express.json() : JSON형식의 요청 본문을 파싱</li>
          <li>bcrypt.compare : 사용자가 입력한 비밀번호와 db비밀번호 비교할 떄</li>
        </ul>
        <br /><br />
        <h3>users2 테이블 설계</h3>
        <p>
          CREATE TABLE users2 ( <br/>
            id INT PRIMARY KEY AUTO_INCREMENT, <br/>
            username VARCHAR(100) UNIQUE NOT NULL, <br/>
            password VARCHAR(255) NOT NULL, <br/>
            email VARCHAR(255) NOT NULL, <br/>
            tel VARCHAR(255) NOT NULL, <br/>
            datetime timestamp NOT NULL DEFAULT current_timestamp <br/>
          )
        </p>
      </div>
    </section>
  )
}

export default Login2