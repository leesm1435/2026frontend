import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router';
import AlterContext from './AlterContext';

function Noodle() {
  const [data, setData] = useState([]);
  const {setNoodleCount} = useContext(AlterContext);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 7;

  const [inputKeyword, setInputKeyword] = useState('');
  const [keyword, setKeyword] = useState('');

  const handleSearch = () => {
    setKeyword(inputKeyword);
    setCurrentPage(1);
  }

  const filterData = data.filter(item => (item.name ?? '').toLowerCase().includes(keyword.toLowerCase()));

  const handleKeyDown = (e) => {
    if(e.key === 'Enter') {
      handleSearch();
    }
  }

  const indexOfLast = currentPage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;

  const currentItems = filterData.slice(indexOfFirst, indexOfLast);

  const totalPage = Math.ceil(filterData.length/itemPerPage);

  let startPage = Math.max(1, currentPage-2);
  let lastPage = Math.min(totalPage, startPage+4);
  startPage = Math.max(1, lastPage-4);


  const pageNumbers = Array.from({length : lastPage-startPage+1}, (_,i) => startPage+i);
  const loadData = () => {
    axios
    .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/noodle')
    .then((res) => {
      setData(res.data);
      setNoodleCount(res.data.length);
    })
    .catch(err => console.log(err));
  }

  useEffect(() => {
    loadData();
  }, []);

  const deleteData = (num) => {
    if(window.confirm('정말로 삭제하시겠습니까?')) {
      axios
        .delete(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/noodle/${num}`)
        .then(() => {
          alert('데이터가 성공적으로 삭제되었습니다.')
          loadData();
        })
        .catch(err => {
          console.log(err);
          alert('삭제에 실패했습니다.');
        });
    }
  };

  return (
    <section>
      <h3>4. noodle</h3>

      <table>
        <thead>
          <tr>
            <th>번호</th>
            <th>상품명</th>
            <th>회사</th>
            <th>종류</th>
            <th>가격</th>
            <th>유통기한</th>
            <th>등록일</th>
            <th>관리</th>
          </tr>
        </thead>

        <tbody>
          {
            currentItems.map((noodle) => (
              <tr key={noodle.num}>
                <td>{noodle.num}</td>
                <td>{noodle.name}</td>
                <td>{noodle.company}</td>
                <td>{noodle.kind}</td>
                <td>{Number(noodle.price).toLocaleString()}</td>
                <td>{noodle.e_date}</td>
                <td>{noodle.reg_date?.substring(0, 10) ?? '-'}</td>
                <td>
                  <button className="btn update_btn" onClick={() => navigate(`/noodle/${noodle.num}`)}>수정</button>&nbsp;
                  <button className="btn del_btn" onClick={() => deleteData(noodle.num)}>삭제</button>  
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>

      <div className='table_bottom'>
        <button className='btn insert_btn' onClick={() => navigate('/noodle/create')}>상품등록</button>
      </div>

      <div style={{width:'760px', textAlign:'center'}}>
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
              }}
            >
              이전
            </button>
        }
        
        {
          pageNumbers.map((num) => (
            <button
              key={num}
              style={{
                margin: '5px',
                padding:'5px 10px',
                border:'1px solid #ccc',
                borderRadius:'4px',
                background:currentPage===num?'#4caf50':'#f0f0f0',
                color:currentPage===num?'#fff':"#000"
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
              }}
            >
              다음
            </button>
        }
      </div>
      <div style={{width:'760px', textAlign:'center', marginTop:'10px'}}>
        <input 
          type='search'
          placeholder='면류 상품명 검색'
          value={inputKeyword}
          onChange={(e) => setInputKeyword(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            width:'250px',
            padding:'8px',
            border:'1px solid #ccc',
            borderRadius:'4px'
          }}
        />

        {/* 검색버튼 */}
        <button
          style={{
            marginLeft:'10px',
            padding:'8px 15px',
            border:'1px solid #ccc',
            borderRadius:'4px',
            background:'#4caf50',
            color:'#fff',
            cursor:'pointer'
          }}
          onClick={handleSearch}
        >검색</button>
      </div>
    </section>
  )
}

export default Noodle