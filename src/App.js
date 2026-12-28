import './App.css';
import React from 'react'
import {BrowserRouter, Routes, Route, Link} from 'react-router';
import Main from './components/Main';
import Goods from './components/Goods';
import GoodsCreate from './components/GoodsCreate';
import GoodsUpdate from './components/GoodsUpdate';
import BookStore from './components/BookStore';
import BookStoreCreate from './components/BookStoreCreate';
import Fruits from './components/Fruits';
import Noodle from './components/Noodle';
import BookStoreUpdate from './components/BookStoreUpdate';
import FruitsCreate from './components/FruitsCreate';
import FruitsUpdate from './components/FruitsUpdate';
import Login from './components/Login';
import Join from './components/Join';
import Login2 from './components/Login2';
import Join2 from './components/Join2';
import Question from './components/Question';
import { AlterProvider, AlterContext } from './components/AlterContext';
import NoodleCreate from './components/NoodleCreate';
import NoodleUpdate from './components/NoodleUpdate';

// 자식 컴포넌트
function AppContent() {
  const { goodsCount, fruitsCount, bookstoreCount, noodleCount ,qnaCount, loginCount, login2Count } = React.useContext(AlterContext);
  const badgeStyle = {
    display:'inline-block',
    marginLeft: '5px',
    background:'#f00',
    color:'#fff',
    borderRadius:'50%',
    width:'22px',
    height:'22px',
    fontSize:'14px',
    textAlign: 'center',
    lineHeight:'22px',
    fontWeight:'bold'
  }
  console.log('현재 Q&A 개수:', qnaCount);
  return (
    <>
      <BrowserRouter>
        <header>
          <h1>Frontend(React) + Backend(MySQL) Setting, DB데이터 입력(C)/출력(R)/수정(U)/삭제(D)</h1>
          <nav>
            <ul>
              <li><Link to='/'>Main</Link></li>
              <li><Link to='/goods'>Goods
                {goodsCount > 0 &&(
                  <span style={badgeStyle}>
                    {goodsCount}
                  </span>
                )} 
              </Link></li>

              <li><Link to='/bookstore'>bookstore
                {
                  bookstoreCount > 0 &&(
                  <span style={badgeStyle}>
                    {bookstoreCount}
                  </span>
                )}
              </Link></li>

              <li><Link to='/fruits'>fruits
                {
                  fruitsCount > 0 &&(
                  <span style={badgeStyle}>
                    {fruitsCount}
                  </span>
                )}
              </Link></li>

              <li><Link to='/noodle'>noodle
                {
                  noodleCount > 0 &&(
                  <span style={badgeStyle}>
                    {noodleCount}
                  </span>
                )}
              </Link></li>

              <li><Link to='/question'>question
                {
                  qnaCount > 0 &&(
                  <span style={badgeStyle}>
                    {qnaCount}
                  </span>
                )}
              </Link></li>

              <li><Link to='/login'>로그인&회원가입
                {
                  loginCount > 0 &&(
                  <span style={badgeStyle}>
                    {loginCount}
                  </span>
                )}
              </Link></li>

              <li><Link to='/login2'>로그인&회원가입 ver.2
                {
                  login2Count > 0 &&(
                  <span style={badgeStyle}>
                    {login2Count}
                  </span>
                )}
              </Link></li>
            </ul>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path='/' element={<Main />}></Route>
            {/* 굿즈 페이지 */}
            <Route path='/goods' element={<Goods />}></Route>
            <Route path='/goods/goodscreate' element={<GoodsCreate />}></Route>
            <Route path='/goods/:g_code' element={<GoodsUpdate />}></Route>

            {/* bookstore 페이지 */}
            <Route path='/bookstore' element={<BookStore />}></Route>
            <Route path='/bookstore/bookstorecreate' element={<BookStoreCreate />}></Route>
            <Route path='/bookstore/:CODE' element={<BookStoreUpdate />}></Route>

            {/* fruits 페이지 */}
            <Route path='/fruits' element={<Fruits />}></Route>
            <Route path='/fruits/fruitscreate' element={<FruitsCreate />}></Route>
            <Route path='/fruits/:num' element={<FruitsUpdate />}></Route>

            {/* noodle 페이지 */}
            <Route path='/noodle' element={<Noodle />}></Route>
            <Route path='/noodle/create' element={<NoodleCreate />}></Route>
            <Route path='/noodle/:num' element={<NoodleUpdate />}></Route>

            {/* 로그인&회원가입 페이지 */}
            <Route path='/login' element={<Login />}></Route>
            <Route path='/login2' element={<Login2 />}></Route>
            <Route path='/register' element={<Join />}></Route>
            <Route path='/register2' element={<Join2 />}></Route>


            <Route path='/question' element={<Question />}></Route>
          </Routes>
        </main>
        <footer>
          <address>
            Copyrights&copy;2026 React Frontend_Backend + MySQL allrights reserved.
          </address>
        </footer>
      </BrowserRouter>
    </>
  );
}

// 부모 컴포넌트
function App() {
  return (
    <AlterProvider>
    <AppContent />
    </AlterProvider>
  )
}
export default App;
