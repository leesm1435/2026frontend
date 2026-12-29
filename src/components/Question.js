import React, { useState } from 'react'
import '../css/Question.css'
import axios from 'axios'
import QuestionList from './QuestionList';

function Question() {
  const [formData, setFormData] = useState({
    name:'',
    phone:'',
    email:'',
    content:''
  });
  const [refreshKey, setRefreshKey] = useState(0);

  const [agree, setAgree] = useState(false);

  const handleChange = (e) => {
    const {name, value} = e.target;

    setFormData(prev => ({
      ...prev,
      [name]:value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    // 채크박스에 체크를 하지 않았다면
    if(!agree) { 
      alert('개인정보처리방침에 동의해주세요.');
      return;
    }

    axios
      .post('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/api/question', formData)
      .then(() => {
        alert('문의 사항이 접수되었습니다.');
        setFormData({
          name:'',
          phone:'',
          email:'',
          content:''
        })
        setAgree(false);
        setRefreshKey(prev => prev + 1);
      })
      .catch(err => {
        console.log(err);
        alert('문의 사항 접수에 실패했습니다.');
      })
  }

  return (
    <div>
      <section>
        <h2>Question</h2>
        <form className='qna_form' onSubmit={handleSubmit}>
          <div className='qna'>
            <h3>정성을 다해 답변을 해드리겠습니다.</h3>
            <div className='left_form'>
              <p>
                <label htmlFor='name'>성함</label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  placeholder='성함을 입력하세요'
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </p>

              <p>
                <label htmlFor='phone'>전화번호</label>
                <input
                  type='tel'
                  id='phone'
                  name='phone'
                  placeholder='예) 01012345678'
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </p>

              <p>
                <label htmlFor='email'>이메일</label>
                <input 
                  type='email'
                  id='email'
                  name='email'
                  placeholder='이메일 주소를 입력하세요.'
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </p>
            </div>

            <div className='right_form'>
              <p>
                <label htmlFor='content'>문의 내용</label>
                <textarea
                  cols='30' rows='10'
                  id='content'
                  name='content'
                  placeholder='문의내용을 입력하세요.'
                  value={formData.content}
                  onChange={handleChange}
                  required
                />       
              </p>
            </div>

            {/* 동의하기 체크밗, 전송버튼 */}
            <div className='agree'>
              <p>
                <input 
                  type='checkbox'
                  id='agree'
                  checked={agree}
                  onChange={e => setAgree(e.target.checked)}
                />
                <label htmlFor='agree'>개인정보 처리방침에 동의합니다.</label>
              </p>
              <button type='submit'>SEND</button>
            </div>
          </div>
        </form>
      </section>
      <QuestionList refreshKey={refreshKey} />
    </div>
  )
}

export default Question