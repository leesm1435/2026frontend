import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import AlterContext from './AlterContext';

function Fruits() {
  const [data, setData] = useState([]);
  const {setFruitsCount} = useContext(AlterContext);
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
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/fruits')
      .then((res) => {
        setData(res.data);
        setFruitsCount(res.data.length);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteData = (num) => {
    if(window.confirm('정말로 삭제하시겠습니까?')) {
      axios
        .delete(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/fruits/${num}`)
        .then(() => {
          loadData();
        })
        .catch(err => {
          console.log(err);
          alert('삭제에 실패했습니다.');
        });
    }
  }

  return (
    <section>
      <h3>3. Fruits</h3>

      <table>
        <caption>Fruits 테이블 DB 입력/출력/삭제/수정</caption>
        <thead>
          <tr>
            <th>번호</th>
            <th>과일명</th>
            <th>가격</th>
            <th>색상</th>
            <th>원산지</th>
            <th>등록/수정일</th>
            <th>관리</th>
          </tr>
        </thead>

        <tbody>
          {
            currentItems.map((item) => (
              <tr key={item.num}>
                <td>{item.num}</td>
                <td>{item.name}</td>
                <td>{Number(item.price).toLocaleString()}</td>
                <td>{item.color}</td>
                <td>{item.country}</td>
                <td>{item.reg_date?.substring(0, 10) ?? '-'}</td>
                <td>
                  <button className="btn update_btn" onClick={() => navigate(`/fruits/${item.num}`)}>수정</button>&nbsp;
                  <button className="btn del_btn" onClick={() => deleteData(item.num)}>삭제</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>

      <div className='table_bottom'>
        <button className='btn insert_btn' onClick={() => navigate('/fruits/fruitscreate')}>상품등록</button>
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
          placeholder='과일명 검색'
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

export default Fruits