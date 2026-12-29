import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import AlterContext from "./AlterContext";

function BookStore() {
  // 1. 상태변수 만들기
  const [data, setData] = useState([]); // 기본값 비어있음
  const {setBookstoreCount} = useContext(AlterContext);
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 7;

  const [inputKeyword, setInputKeyword] = useState('');
  const [keyword, setKeyword] = useState('');

  const handleSearch = () => {
    setKeyword(inputKeyword);
    setCurrentPage(1);
  }

  const filterData = data.filter(item => `${item.AREA1 ?? ''} ${item.AREA2 ?? ''} ${item.AREA3 ?? ''}`.toLowerCase().includes(keyword.toLowerCase()));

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

  // 2. 데이터를 비동기로 받아서 출력합니다.
  const loadData = () => {
    axios
      .get("https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/bookstore") // 해당주소로 요청한 json데이터 파일을 db에서 가져옵니다.
      .then((res) => {
        // 성공시 내용 작성
        setData(res.data); // 데이터 저장
        setBookstoreCount(res.data.length);
      })
      .catch((err) => console.log(err)); // 살패시 내용 작성
  };

  // 3. 데이터를 한번만 요청하여 받는다. useEffect
  useEffect(() => {
    loadData(); // 비동기 방식으로 함수를 실행
  }, []);

  const deleteData = (CODE) => {
    if(window.confirm('정말로 삭제하시겠습니까?')) {
      axios
      .delete(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/bookstore/${CODE}`)
      .then(() => {
        alert('데이터가 성공적으로 삭제되었습니다.')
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
      <h2>2.BookStore</h2>
      <p>
        * MYSQL DB에 있는 자료를 출력(Select)하고, 자료입력(Insert),
        삭제(Delete), 수정(Update)를 실습 응용한다. - CRUD
      </p>

      <h3>기능 추가사항</h3>
      <ol>
        <li>
          1. create 메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함.
        </li>
        <li>
          2. update메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함.
        </li>
        <li>
          3. delete 메뉴 : 해당 id값에 일치하는 자료 삭제 요청(axios.delete)
        </li>
        <li>4. 삭제 후 목록 다시 불러오기(자동 갱신)</li>
        <li>5. 페이지네이션(Pagination)</li>
        <li>6. 글등록, 삭제시 해당 상태값 불러와 conText표시하기</li>
      </ol>

      <table>
        <caption>BOOKSTORE DB입력/출력/삭제/수정</caption>
        <thead>
          <tr>
            <th>코드번호</th>
            <th>서점명</th>
            <th>지역1</th>
            <th>지역2</th>
            <th>지역3</th>
            <th>주문개수</th>
            <th>주문자</th>
            <th>주문자 연락처</th>
            <th>관리버튼</th>
          </tr>
        </thead>

        <tbody>
          {/* backend에서 db요청하여 json데이터 형식으로 결과를 받아 map함수로 출력을 합니다. */}
          {currentItems.map((item) => (
            <tr key={item.CODE}>
              <td>{item.CODE}</td>
              <td>{item.NAME}</td>
              <td>{item.AREA1}</td>
              <td>{item.AREA2}</td>
              <td>{item.AREA3}</td>
              <td>{Number(item.BOOK_CNT).toLocaleString()}</td>
              <td>{item.OWNER_NM}</td>
              <td>{item.TEL_NUM}</td>
              <td>
                <button className="btn update_btn" onClick={() => navigate(`/bookstore/${item.CODE}`)}>수정</button>&nbsp;
                <button className="btn del_btn" onClick={() => deleteData(item.CODE)}>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className='table_bottom btn_group'>
        <button className="btn insert_btn" onClick={() => navigate('/bookstore/bookstorecreate')}>상품등록</button>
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
          placeholder='지역명 검색'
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
  );
}

export default BookStore;
