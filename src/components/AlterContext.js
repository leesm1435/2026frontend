import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios';

// 1. 컨텍스트 생성 - 공유할 데이터 공간(컨텍스터)를 생성합니다.
export const AlterContext = createContext();

// 2. 전역변수를 전달하기 위한 함수(부모)
export function AlterProvider({children}) {
  // 상태변수 선언
  const [goodsCount, setGoodsCount] = useState(0);
  const [fruitsCount, setFruitsCount] = useState(0);
  const [bookstoreCount, setBookstoreCount] = useState(0);
  const [noodleCount, setNoodleCount] = useState(0);
  const [qnaCount, setQnaCount] = useState(0);
  const [loginCount, setLoginCount] = useState(0);
  const [login2Count, setLogin2Count] = useState(0);

  // 비동기 방식으로 백엔드에 접근하여 각 테이터 개수를 가져옵니다.
  useEffect(() => {
    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/goods')
      .then(res => setGoodsCount(res.data.length))
      .catch(err => {
        if(axios.isCancel(err)) return;
        console.error('상품 개수 조회 실패 : ', err);
        setGoodsCount(0);
      });

    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/fruits')
      .then(res => setFruitsCount(res.data.length))
      .catch(err => {
        if(axios.isCancel(err)) return;
        console.error('과일 개수 조회 실패 : ', err);
        setFruitsCount(0);
      });

    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/bookstore')
      .then(res => setBookstoreCount(res.data.length))
      .catch(err => {
        if(axios.isCancel(err)) return;
        console.error('서점 개수 조회 실패 : ', err);
        setBookstoreCount(0);
      });

    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/noodle')
      .then(res => setNoodleCount(res.data.length))
      .catch(err => {
        if(axios.isCancel(err)) return;
        console.error('면류 개수 조회 실패 : ', err);
        setNoodleCount(0);
      });

    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/api/question')
      .then(res => setQnaCount(res.data.length))
      .catch(err => {
        if(axios.isCancel(err)) return;
        console.error('문의 개수 조회 실패 : ', err);
        setQnaCount(0);
      });

    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/login')
      .then(res => setLoginCount(res.data.count ?? res.data.length ?? 0))
      .catch(err => {
        if(axios.isCancel(err)) return;
        console.error('회원1 개수 조회 실패 : ', err);
        setLoginCount(0);
      });
      
    axios
      .get('https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/login2')
      .then(res => setLogin2Count(res.data.count ?? res.data.length ?? 0))
      .catch(err => {
        if(axios.isCancel(err)) return;
        console.error('회원2 개수 조회 실패 : ', err);
        setLogin2Count(0);
      });
  },[]); // db 가져오기는 한번만 실행

  return (
    <AlterContext.Provider value={{
      // 전달한 변수와 함수명
      goodsCount, setGoodsCount,
      fruitsCount, setFruitsCount,
      bookstoreCount, setBookstoreCount,
      noodleCount, setNoodleCount,
      qnaCount, setQnaCount,
      loginCount, setLoginCount,
      login2Count, setLogin2Count
    }}>
      {children}
    </AlterContext.Provider>
  )
}

export default AlterContext