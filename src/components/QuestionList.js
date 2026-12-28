import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import newicon from '../asset/images/newicon.gif'
function QuestionList() {
  // 1. 가져올 데이터 변수 선언
  const [data, setData] = useState([]);
  
  // 페이지번호 초기값
  const [currentPage, setCurrentPage] = useState(1); //초기값
  const itemPerPage = 5; // 한페이지에 보여질 게시물 수
  const indexOfLast = currentPage * itemPerPage; 
  const indexOfFrist = indexOfLast - itemPerPage;
  const currentItems = data.slice(indexOfFrist, indexOfLast);
  const totalPage = Math.ceil(data.length/itemPerPage);
  let startPage = Math.max(1, currentPage-2);
  let lastPage = Math.min(totalPage, startPage+4);
  const pageNumbers = Array.from({length : lastPage - startPage +1}, (_,i) => startPage+i);


  // 2. question db에 등록된글 조회하여 가져오기
  const loadData = (e) => {
    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/api/question')
      .then(res => setData(res.data))
      .catch(err => console.log(err))
  }

  // 3. 현재 컴포는트 실행시 한번만 데이터 불러오기
  useEffect (() => {
    loadData();
  },[]); // []번 배열일 경우 loadData 한번만 불러옴

// 날짜 형식 변환 함수
// 날짜 형식 변환 함수
const formatDate = (date) => {
  const dateString = String(date).substring(0, 10);
  const [year, month, day] = dateString.split('-');

  return `${year}. ${month}. ${day}.`;
}

// 오늘 날짜 (한국 시간)
const today = new Date().toLocaleDateString('sv-SE', {
  timeZone: 'Asia/Seoul'
}).replaceAll('-', '.').replace(/^(\d{4})\.(\d{2})\.(\d{2})$/, '$1. $2. $3.');

  return (
    <section className='qnalist'>
      <h2>관리자 페이지 - 문의하기 </h2>
      <table>
        <thead>
          <tr>
            <th>NO.</th>
            <th>이름</th>
            <th>연락처</th>
            <th>이메일</th>
            <th>문의내용</th>
            <th>접수일</th>
          </tr>
        </thead>
        <tbody>
          {
            currentItems.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td className="qna_content">
                  <span className="qna_text">
                    {item.content}
                  </span>

                  {formatDate(item.date) === today && (
                    <img src={newicon} alt="신규글" className="new_icon" />
                  )}
                </td>
                <td>{formatDate(item.date)}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
      
      <div className='qna_pagination'>
        {
          currentPage > 1 && 
            <button 
              onClick={() => setCurrentPage(currentPage-1)} 
              style={{
                marginRight:'5px', 
                background:'#f0f0f0', 
                color:'#000', 
                padding:'2px 8px', 
                border:'1px solid #ccc', 
                borderRadius:'4px'
              }}>
            이전
            </button>
        }

        {
          pageNumbers.map(num => (
            <button
              key={num}
              style={{
                marginRight: '5px',
                background:currentPage === num?'#4caf50':'#f0f0f0',
                color:currentPage === num ?'#fff':'#000',
                padding:'6px 12px',
                border:'1px solid #ccc',
                borderRadius:'4px'
              }}
              onClick={() => setCurrentPage(num)}        
            >
              {num}
            </button>
          )) 
        }

        {
          currentPage < totalPage &&
            <button 
              onClick={() => setCurrentPage(currentPage+1)} 
              style={{
                marginRight:'5px', 
                background:'#f0f0f0',
                color:'#000', 
                padding:'2px 8px', 
                border:'1px solid #ccc', 
                borderRadius:'4px'
              }}>
              다음
            </button>
        }
      </div>
    </section>
  )
}

export default QuestionList
