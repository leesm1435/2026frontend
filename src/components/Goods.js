import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';
import { AlterContext } from '../components/AlterContext';

function Goods() {
  // json 데이터 값, url 주소값 변수
  const [data, setData] = useState([]); // json데이터 파일을 담기 위한 변수
  const navigate = useNavigate(); // url주소를 가져오기 위함.

  const {setGoodsCount} = useContext(AlterContext);

  // 현재 페이지 번호 초기값
  const [currentPage, setCurrentPage] = useState(1);

  //  한페이지에 보여줄 페이지 개수
  const itemPerPage = 5;

  // 검색 기능을 위한 상태변수 추가하기 (검색 입력용)
  const [inputKeyword, setInputKeyword] = useState('');

  // 실제 검색에 사용될 키워드
  const [keyword, setKeyword] = useState('');

  // 검색버튼 클릭시 실행되는 함수
  const handleSearch = () => {
    setKeyword(inputKeyword); // 검색어 저장
    setCurrentPage(1); // 검색시 항상 1페이지 부터
  }

  // 검색어과 포함된 데이터만 필터링하기
  const filterData = data.filter(item => (item.g_name ?? '').toLowerCase().includes(keyword.toLowerCase()));

  // 엔터키 누르면 검색됨
  const handleKeyDown = (e) => {
    if(e.key === 'Enter') {
      handleSearch();
    }
  }

  // 1. 상품 리스트 조회하기(출력)
  const loadData = () => {
    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/goods')
      // 요청 성공시
      .then(res => {
        setData(res.data);
        setGoodsCount(res.data.length);
      })
      // 요청실패시
      .catch(err=>console.log(err));
  }

  // 2. useEffect로 loadData 한번만 불러오기
  useEffect(() => {
    loadData();
  },[]);

  // 3. 삭제를 위한 함수
  const deleteData = (g_code) => { // 매개변수로 g_code값을 받는다.
    if(window.confirm('정말로 삭제하시겠습니까?')) {
      axios
        .delete(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/goods/${g_code}`)
        .then(() => { //통신이 성공일 경우 아래 내용을 실행함
          alert('데이터가 성공적으로 삭제되었습니다.');
          loadData(); // 데이터 삭제가 이루어지면 목록을 다시 갱신해야합니다.
        })
        //통신이 실패일 경우 아래 내용을 실행함
        .catch(err => {
          console.log(err);
          alert('삭제에 실패했습니다.');
        });
    } 
  };

  // 4. 페이지번호 현재 게시물 개수
  const indexOfLast = currentPage * itemPerPage;

  const indexOfFirst = indexOfLast - itemPerPage;

  // data 배열 중 현제 페이지에 해당하는 부분만 잘라냅니다.
  // const currentItems = data.slice(indexOfFirst, indexOfLast);
  const currentItems = filterData.slice(indexOfFirst, indexOfLast);

  // 전체 페이지 수 totalPage = Math.ceil($/$) =$, 무조건 올림
  // const totalPage = Math.ceil(data.length/itemPerPage);
  const totalPage = Math.ceil(filterData.length/itemPerPage);

  // 시작번호와 끝번호를 계산
  let startPage = Math.max(1, currentPage-2);
  let lastPage = Math.min(totalPage, startPage+4);
  startPage = Math.max(1, lastPage-4);

  // 페이지 번호 배열(1~5)까지 동적으로 변화되도록 변경해야, 또는 totalPages까지 제한 가능
  const pageNumbers = Array.from({length : lastPage-startPage+1}, (_,i) => startPage+i);
  return (
    <section>
      <h2>1. Goods DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>
      <p>MySql DB에 있는 자료를 출력(Select)하고, 입력(insert), 삭제(delete), 수정(update) 실습하기 - C,R,U,D</p>
      <br />

      <h3>기능 추가사항</h3>
      <ol>
        <li>1. create 메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함.</li>
        <li>2. update메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함.</li>
        <li>3. delete 메뉴 : 해당 id값에 일치하는 자료 삭제 요청(axios.delete)</li>
        <li>4. 삭제 후 목록 다시 불러오기(자동 갱신)</li>
        <li>5. 페이지네이션(Pagination)</li>
        <li>6. 글등록, 삭제시 해당 상태값 불러와 conText표시하기</li>
      </ol>


      <table>
        <thead>
          <tr>
            <th>코드번호</th>
            <th>상품명</th>
            <th>상품가격</th>
            <th>상품관리</th>
          </tr>
        </thead>
        
        <tbody>
          {/* map함수로 데이터 출력 */}
          {
            // data.map((item) => (
            currentItems.map((item) => (
              <tr key={item.g_code}>
                <td>{item.g_code}</td>
                <td>{item.g_name}</td>
                <td>{Number(item.g_cost).toLocaleString()}</td>
                <td>
                  <button className='btn update_btn' onClick={() => navigate(`/goods/${item.g_code}`)}>수정</button>&nbsp;
                  <button className='btn del_btn' onClick={() => deleteData(item.g_code)}>삭제</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
      

      {/* 1. 상품 등룍하기 */}
      <div className='table_bottom btn_group'>
        <button className='btn insert_btn' onClick={() => navigate('/goods/goodscreate')}>상품등록</button>
      </div>

      {/* 페이지 번호 */}
      <div style={{width:'760px' ,textAlign:'center'}}>
        {/* 이전버튼 */}
        {currentPage > 1&&<button onClick={() => setCurrentPage(currentPage-1)} style={{marginRight:'5px', background:'#f0f0f0', color:'#000', padding:'2px 8px', border:'1px solid #ccc', borderRadius:'4px'}}>이전</button>}
        &nbsp;
        {/* 페이지 번호 출력하기 */}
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
        &nbsp;
        {/* 다음버튼 */}
        {currentPage < totalPage &&<button onClick={() => setCurrentPage(currentPage+1)} style={{marginRight:'5px', background:'#f0f0f0', color:'#000', padding:'2px 8px', border:'1px solid #ccc', borderRadius:'4px'}}>다음</button>}
      </div>
      
      {/* 검색기능 */}
      <div style={{width:'760px', textAlign:'center', marginTop:'10px'}}>
        <input 
          type='search'
          placeholder='상품명 검색'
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

export default Goods