import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function BookStoreUpdate() {
  const area2List = {
    서울: ['강남구', '강동구', '강북구', '강서구', '관악구', '광진구', '구로구', '금천구', '노원구', '도봉구', '동대문구', '동작구', '마포구', '서대문구', '서초구', '성동구', '성북구', '송파구', '양천구', '영등포구', '용산구', '은평구', '종로구', '중구', '중랑구'],

    경기: ['수원시', '성남시', '고양시', '용인시', '부천시', '안산시', '안양시', '화성시', '평택시', '의정부시'],

    부산: ['중구', '서구', '동구', '영도구', '부산진구', '동래구', '남구', '북구', '해운대구', '사하구'],

    대구: ['중구', '동구', '서구', '남구', '북구', '수성구', '달서구'],

    광주: ['동구', '서구', '남구', '북구', '광산구'],

    대전: ['동구', '중구', '서구', '유성구', '대덕구'],

    강원: ['춘천시', '원주시', '강릉시', '동해시', '속초시'],

    경남: ['창원시', '김해시', '진주시', '양산시', '거제시'],

    제주도: ['제주시', '서귀포시']
  };

  const area3List = {
    '강남구': ['역삼동', '삼성동', '청담동', '논현동', '대치동'],
    '강서구': ['화곡동', '등촌동', '염창동', '가양동'],
    '마포구': ['합정동', '서교동', '상암동', '공덕동'],
    '송파구': ['잠실동', '가락동', '문정동', '방이동'],

    '수원시': ['팔달구', '영통구', '장안구', '권선구'],
    '성남시': ['수정구', '중원구', '분당구'],

    '해운대구': ['우동', '중동', '좌동', '반여동'],
    '부산진구': ['부전동', '연지동', '전포동', '범천동']
  };

  const [form, setForm] = useState({
    CODE: '',
    NAME: '',
    AREA1: '',
    AREA2: '',
    AREA3: '',
    BOOK_CNT: '',
    OWNER_NM: '',
    TEL_NUM: ''
  });

  const navigate = useNavigate();
  const {CODE} = useParams();
  useEffect(() => {
    axios
      .get(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/bookstore/${CODE}`)
      .then((res) => {
        console.log('서버 응답 값 : ', res.data);

        if(Array.isArray(res.data)) {
          setForm(res.data[0])
        } else {
          setForm(res.data);
        }
      })
      .catch(err => console.log('조회 오류 :', err));
  },[CODE]);

  const handleChange = (e) => {
    const {name, value} = e.target;
    
    setForm((prev) => {
      if(name === 'AREA1'){
        return {
          ...prev,
          AREA1: value,
          AREA2: '',
          AREA3: ''
        };
      }

      if(name === 'AREA2') {
        return {
          ...prev,
          AREA2: value,
          AREA3: ''
        };
      }

      return {
        ...prev,
        [name]:value
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`https://port-0-backend-my6r1289096ab89b.sel3.cloudtype.app/bookstore/${CODE}`, {
        NAME: form.NAME,
        AREA1: form.AREA1,
        AREA2: form.AREA2,
        AREA3: form.AREA3,
        BOOK_CNT: form.BOOK_CNT,
        OWNER_NM: form.OWNER_NM,
        TEL_NUM: form.TEL_NUM
      })
      .then(() => {
        alert('수정 완료');
        navigate('/bookstore');
      })
      .catch(err => console.log('수정 실패', err));

  }

  return (
    <section>
      <h2>BookStore 데이터 수정(업데이트)를 위한 페이지</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="CODE">코드 : </label>
          <input
            type="text"
            name="CODE"
            id="CODE"
            value={form.CODE}
            readOnly
          />
        </div>

        <div>
          <label htmlFor="NAME">이름 : </label>
          <input
            type="text"
            name="NAME"
            id="NAME"
            value={form.NAME}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="AREA1">지역1(시) : </label>
          <select
            id="AREA1"
            name="AREA1"
            value={form.AREA1}
            onChange={handleChange}
            required
          >
            <option value="">지역을 선택하세요</option>
            <option value="서울">서울</option>
            <option value="경기">경기</option>
            <option value="경남">경남</option>
            <option value="광주">광주</option>
            <option value="강원">강원</option>
            <option value="대전">대전</option>
            <option value="대구">대구</option>
            <option value="부산">부산</option>
            <option value="제주도">제주도</option>
          </select>
        </div>

        <div>
          <label htmlFor="AREA2">지역2 : </label>
          <select
            name="AREA2"
            id="AREA2"
            value={form.AREA2}
            onChange={handleChange}
            required
          >
            <option value="">구/시를 선택하세요</option>
            {area2List[form.AREA1]?.map((area, index) => (
              <option key={index} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="AREA3">지역3(동) : </label>
          <select
            name="AREA3"
            id="AREA3"
            value={form.AREA3}
            onChange={handleChange}
            required
          >
            <option value="">동을 선택하세요</option>

            {area3List[form.AREA2]?.map((area, index) => (
              <option key={index} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="BOOK_CNT">상품개수 : </label>
          <input
            type="number"
            name="BOOK_CNT"
            id="BOOK_CNT"
            value={form.BOOK_CNT}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="OWNER_NM">대표자명 : </label>
          <input
            type="text"
            name="OWNER_NM"
            id="OWNER_NM"
            value={form.OWNER_NM}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="TEL_NUM">전화번호 : </label>
          <input
            type="tel"
            name="TEL_NUM"
            id="TEL_NUM"
            value={form.TEL_NUM}
            onChange={handleChange}
            placeholder="02-1234-5678"
          />
        </div>

        <div>
          <button type="submit" className="btn insert_btn">
            수정하기
          </button>
        </div>
      </form>
    </section>
  );
}

export default BookStoreUpdate;
