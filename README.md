<div align="center">

<img src="https://github.com/user-attachments/assets/db2ea3c7-272e-41dd-a0be-b3788b5798a4" width="100%" alt="띵스룸 DdingsRoom — 명지대학교 학생회관 스터디룸 & 휴게공간 예약 시스템" />

<br/><br/>

<a href="https://www.ddingsroom.com"><img src="https://img.shields.io/badge/Live-ddingsroom.com-798DFD?style=for-the-badge" alt="Live" /></a>
<img src="https://img.shields.io/badge/%EC%9A%B4%EC%98%81_%EC%A4%91-2025.09_~-22C55E?style=for-the-badge" alt="운영 중 2025.09~" />
<img src="https://img.shields.io/badge/%ED%95%99%EC%83%9D%EC%A7%80%EC%9B%90%ED%8C%80-%EA%B3%B5%EC%8B%9D_%EC%B1%84%ED%83%9D-3D54E8?style=for-the-badge" alt="학생지원팀 공식 채택" />
<img src="https://img.shields.io/badge/%EC%B0%BD%EC%9D%98%EC%A0%81_SW_%EA%B2%BD%EC%A7%84%EB%8C%80%ED%9A%8C-%EC%9E%A5%EB%A0%A4%EC%83%81-F59E0B?style=for-the-badge" alt="창의적 SW 경진대회 장려상" />
<a href="#-awards--press"><img src="https://img.shields.io/badge/%EC%96%B8%EB%A1%A0_%EB%B3%B4%EB%8F%84-5%EA%B1%B4-475569?style=for-the-badge" alt="언론 보도 5건" /></a>

<h3>띵스룸은 예약 시스템이 없어 발생한 학생회관 스터디룸 문제를 해결하여<br/>학교에 공식 채택된 예약 서비스입니다.</h3>

<a href="https://www.ddingsroom.com"><b>🔗 서비스 바로가기</b></a> &nbsp;|&nbsp;
<a href="https://www.ddingsroom.com/service-manual"><b>📖 이용 가이드</b></a> &nbsp;|&nbsp;
<a href="https://github.com/{ORG}/{BACKEND_REPO}"><b>🔧 Backend</b></a>

<br/><br/>

| 👥 누적 가입자 | 📅 누적 예약 | 👀 누적 조회수 | 🏫 운영 공간 |
| :---: | :---: | :---: | :---: |
| **2,007명** | **15,113건** | **150,000+** | **9곳** |

<sub>2026.12.13 기준 &nbsp;|&nbsp; 가입자 & 예약: 서비스 DB(관리자 페이지) &nbsp;|&nbsp; 조회수: Google Analytics</sub>

</div>

<br/>

## 🎬 Demo

<table>
  <tr>
    <td align="center" width="50%">
      <b>예약하기</b><br/>
      <sub>오늘 & 내일 현황 확인 → 입실 시간 선택 → 퇴실은 1, 2시간 뒤만 선택 가능</sub>
    </td>
    <td align="center" width="50%">
      <b>공지, 커뮤니티, 건의/신고</b><br/>
      <sub>학생지원팀 공지 → 일반 & 분실물 게시판 → 사진 첨부 건의</sub>
    </td>
  </tr>
  <tr>
    <td align="center"><img src="https://github.com/user-attachments/assets/5408fe96-8361-4114-895d-fbec54c490f3" width="300" alt="예약 흐름 데모" /></td>
    <td align="center"><img src="https://github.com/user-attachments/assets/d215fca0-1bcc-4bda-adf7-19b6ab76657d" width="300" alt="공지, 커뮤니티, 건의 데모" /></td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <b>관리자 페이지 (학생지원팀)</b><br/>
      <sub>대시보드 → 날짜별 예약(강제 취소) → 사용자 관리(차단) → 건의 내역 → 스터디룸 상태 관리 (개인정보는 블러 처리)</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="https://github.com/user-attachments/assets/96b7b300-2bf2-4b07-a063-059da042559f" width="100%" alt="관리자 페이지 데모" /></td>
  </tr>
</table>

<br/>

## 🧭 Problem — 기록이 없던 스터디룸

> 학생회관 4층 스터디룸에는 예약 시스템이 없었습니다.<br/>
> 짐을 올려두면 하루 종일 '내 자리'가 됐고, 누가 언제 썼는지는 아무도 알 수 없었습니다.

| | 🙋 학생이 겪은 문제 | 🏫 학생지원팀이 겪은 문제 |
| --- | --- | --- |
| **공정성** | 짐으로 자리 맡기, 특정 개인 & 단체의 장시간 독점 | 무단 사용 신고가 들어와도 사실을 확인할 방법이 없음 |
| **위생 & 관리** | 음식물, 쓰레기, 개인 물품 방치 | 누가 썼는지 몰라 책임을 물을 수 없음 |
| **현황 파악** | 빈 방이 있는지 직접 가 봐야 앎 | 이용 현황과 수요를 보여줄 데이터가 없음 |

**핵심 원인은 하나였습니다.** "누가, 언제, 얼마나" 쓰는지에 대한 **기록이 없었다**는 것.<br/>
같은 불편을 겪던 학생 개발자들이 학생지원팀에 먼저 제안했고, 학생지원팀의 승인을 받아 학교 공식 서비스로 개발했습니다.

<details>
<summary>📎 문제 정의 & 해결 방향 원본 이미지</summary>
<br/>
<p align="center">
  <img src="https://github.com/user-attachments/assets/6bf22931-ca92-4fb0-9fcc-75d0a9a1ba52" width="80%" alt="기존 스터디룸 이용의 문제점" />
  <img src="https://github.com/user-attachments/assets/55bab86b-3409-46a4-9af8-d456258cf3e9" width="80%" alt="예약 기반 운영으로의 해결 방향" />
</p>
</details>

<br/>

## 📈 Impact — 운영 성과

### 해결한 문제

| 띵스룸 이전 | 띵스룸 이후 |
| --- | --- |
| ❌ 짐으로 자리를 맡고 하루 종일 독점 | ✅ **1인 하루 최대 2시간**, 1, 2시간 단위 예약, 같은 방 연속 예약 차단 |
| ❌ 무단 사용을 확인하거나 막을 방법이 없음 | ✅ 실시간 예약 현황 공개, **미예약 사용자 신고**, 관리자 **예약 강제 취소** |
| ❌ 위생 & 파손 책임을 물을 수 없음 | ✅ **학교 이메일(@mju.ac.kr) 인증**으로 이용자 특정 |
| ❌ 빈 방을 확인하려면 직접 가 봐야 함 | ✅ 9개 공간의 오늘 & 내일 현황을 **휴대폰으로 바로 확인** |
| ❌ 학생지원팀에 이용 데이터가 없음 | ✅ **관리자 대시보드**로 예약, 사용자, 공간 상태를 직접 관리 |
| ❌ 불편을 전할 창구가 없음 | ✅ **사진 첨부 건의 & 신고** → 관리자 답변 (약 80건 접수) |


### 성장 추이

| 기준일 | 누적 가입자 | 누적 예약 | 누적 조회수 |
| --- | ---: | ---: | ---: |
| 2026.03.12 | 603명 | 3,381건 | 3.4만 |
| 2026.04 | 850여 명 | 5,460건 | 4.5만 |
| **2026.12.13** | **2,007명** | **15,113건** | **15만** |

> [!NOTE]
> **9개월 만에 가입자 3.3배, 누적 예약 4.5배.**
> - 가입자 1명당 평균 **약 7.5회** 예약 — 한 번 쓰고 마는 서비스가 아니라 반복해서 쓰는 서비스
> - 운영일 기준 하루 평균 **약 36건** 예약<sup>※</sup>
> - Google Analytics 누적 활성 사용자 **8.9천 명**, 세션 **4.2만 회** (2025.09.01 ~ 2026.12.13)

<sub>※ 첫 예약(2025.08.18)부터 2026.12.13까지 483일 기준 </sub>

### 트래픽 패턴

<p align="center">
  <img src="https://github.com/user-attachments/assets/58157868-5fd6-4170-a08a-185ba01dc74c" width="90%" alt="Google Analytics 일별 조회수 (2025.09.01 ~ 2026.12.13)" />
  <br/><sub>Google Analytics 일별 조회수 (2025.09.01 ~ 2026.12.13)</sub>
</p>

- **2025.09 ~ 12** — 공식 운영 첫 학기부터 꾸준히 쓰이고, 시험 기간 전후로 조회수가 올라갑니다.
- **2025.12.23 ~ 2026.02.28** — 학생회관 4층 환경개선 공사로 운영이 중단돼 조회수가 거의 없습니다.
- **2026.03 ~ 06** — 운영 재개와 휴게공간 확대 이후 조회수가 크게 늘어, 하루 최고 **약 1.3천 회**를 기록했습니다.
- **2026.07 ~ 08** — 여름방학 동안 낮게 유지되다가, **2026.09 개강과 함께 다시 하루 1천 회 이상**으로 유지중입니다.

<br/>

## ✨ Features

### 🙋 학생

| 기능 | 설명 |
| --- | --- |
| **예약** | 오늘 & 내일 9개 공간 현황(예약 가능, 예약됨, 지난 시간), 10분 단위 입실 시간, 퇴실은 1, 2시간 뒤만 선택, 휴게공간 4는 장애 학생 전용 |
| **홈** | 오늘의 혼잡도, 내가 예약한 방, 처음 온 사용자를 위한 이용 가이드 |
| **마이페이지** | 예약 내역 조회 & 취소, 내가 쓴 글 & 댓글, 비밀번호 재설정, 회원 탈퇴 |
| **회원가입 & 로그인** | @mju.ac.kr 이메일 인증, 로그인 유지 |
| **커뮤니티** | 일반 게시판, 분실물 게시판 |
| **건의/신고** | 6개 분류(분실물, 기물 파손, 시설 고장, 소음, 미예약 사용자, 기타), 장소 지정, 사진 최대 5장, 처리 내역 확인 |
| **공지사항** | 학생지원팀 공지 확인 |

### 🏫 학생지원팀 (관리자)

| 메뉴 | 설명 |
| --- | --- |
| **대시보드** | 오늘 & 내일 예약, 최근 커뮤니티 글, 답변 대기 건의를 한 화면에 |
| **날짜별 예약 현황 & 예약 목록** | 날짜별 예약 확인, 무단 이용 & 노쇼 대응용 **예약 강제 취소**, 전체 예약 이력 |
| **사용자 관리** | 가입자 조회 & 상세 정보, 이용 제한(차단) |
| **건의 내역** | 분류, 장소, 답변 여부로 필터링하고 답변 |
| **스터디룸 관리** | 공간별 상태 전환 — 예약 가능, 사용 중, 점검 중 |
| **커뮤니티 & 공지사항 관리** | 게시글 관리, 공지 작성 |

<details>
<summary>🗺️ 유저 플로우 (학생 & 학생지원팀)</summary>
<br/>
<p align="center">
  <img src="https://github.com/user-attachments/assets/790b56b9-de39-4e4a-b6dc-aca92b29f124" width="80%" alt="학생 유저 플로우" />
  <img src="https://github.com/user-attachments/assets/fdd2364b-6337-4739-96c7-00b2a7941f52" width="80%" alt="학생지원팀 유저 플로우" />
</p>
</details>

<br/>

## 📦 Repositories

| Repository | 역할 | 주요 기술 |
| --- | --- | --- |
| **Frontend** (이 레포) | 학생용 예약 서비스 + 학생지원팀 관리자 백오피스 | Next.js (App Router), TypeScript, Zustand, TanStack Query |
| [**Backend**](https://github.com/{ORG}/{BACKEND_REPO}) | 인증, 예약, 커뮤니티, 관리자 API, 클라우드 인프라 | Backend 레포 README 참고 |

<br/>

## 🏗 Frontend Architecture & Tech Stack

<p align="center">
  <img src="https://github.com/user-attachments/assets/9ffb0907-a32a-4ce4-9572-548fa9f33277" width="80%" alt="DdingsRoom Frontend Architecture" />
  <br/><sub>Frontend Architecture (Backend 아키텍처는 Backend 레포에서 다룹니다)</sub>
</p>

- **Next.js App Router**로 학생 서비스와 관리자 백오피스를 한 프로젝트에서 구성하고, **Zustand**(클라이언트 상태)와 **TanStack Query**(서버 상태)로 상태를 분리
- **HttpOnly Cookie** 기반 인증, **Axios Interceptor**로 토큰 재발급 & 동시 요청 제어, **Next.js Rewrite(/backend)**로 Same-Origin API 프록시
- **GitHub Actions + Vercel**로 코드 검증과 배포를 자동화하고, **Sentry**와 **Google Analytics**로 오류와 이용 현황을 추적

| 영역 | 기술 |
| --- | --- |
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Zustand](https://img.shields.io/badge/Zustand-443E38?style=flat-square) ![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat-square&logo=reactquery&logoColor=white) ![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **DevOps & 모니터링** | ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) ![Sentry](https://img.shields.io/badge/Sentry-362D59?style=flat-square&logo=sentry&logoColor=white) ![Google Analytics](https://img.shields.io/badge/Google_Analytics-E37400?style=flat-square&logo=googleanalytics&logoColor=white) |
| **협업 & 품질** | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/Prettier-1A2C34?style=flat-square&logo=prettier&logoColor=F7B93E) ![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white) |


<br/>

## 🏆 Awards & Press

<table>
  <tr>
    <td>
      <b>🏆 제4회 2025학년도 명지대학교 창의적 SW 프로그램 경진대회 — 장려상 2025.10.17 시상</b><br/>
      <br/>
      <b>📰 언론 보도 및 학교 공식 소개</b>
      <ul>
        <li><a href="https://mju.ac.kr/mjukr/303/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGbWp1a3IlMkYxNjclMkYyMzE4MzIlMkZhcnRjbFZpZXcuZG8lM0Y%3D">명지대학교 공식 홈페이지</a></li>
        <li><a href="https://www.joongang.co.kr/article/25428010">중앙일보</a></li>
        <li><a href="https://lifenlearning.chosun.com/pan/site/data/html_dir/2026/05/13/2026051302886.html">조선일보</a></li>
        <li><a href="https://news.unn.net/news/articleView.html?idxno=592501">한국대학신문</a></li>
        <li><a href="https://edu.donga.com/news/articleView.html?idxno=107512">에듀동아</a></li>
      </ul>
    </td>
  </tr>
</table>

<br/>

## 👥 Team

### 1차 — 서비스 개발 및 런칭 (2025)

<table>
  <tr>
    <th align="left" colspan="1">Frontend</th>
  </tr>
  <tr>
    <td align="center" width="190"><a href="https://github.com/u-zzn"><img src="https://github.com/u-zzn.png" width="80" alt="정유진" /></a><br/><b>정유진</b><br/><sub>Frontend Lead & PM</sub><br/><sub><a href="https://github.com/u-zzn">@u-zzn</a></sub></td>
  </tr>
</table>

<table>
  <tr>
    <th align="left" colspan="4">Backend</th>
  </tr>
  <tr>
    <td align="center" width="190"><a href="https://github.com/euntaek4187"><img src="https://github.com/euntaek4187.png" width="80" alt="최은택" /></a><br/><b>최은택</b><br/><sub>Backend Lead & PM & Infra</sub><br/><sub><a href="https://github.com/euntaek4187">@euntaek4187</a></sub></td>
    <td align="center" width="190"><a href="https://github.com/agi040922"><img src="https://github.com/agi040922.png" width="80" alt="정경훈" /></a><br/><b>정경훈</b><br/><sub>Backend Developer</sub><br/><sub><a href="https://github.com/agi040922">@agi040922</a></sub></td>
    <td align="center" width="190"><a href="https://github.com/kyb65"><img src="https://github.com/kyb65.png" width="80" alt="김예본" /></a><br/><b>김예본</b><br/><sub>Backend Developer</sub><br/><sub><a href="https://github.com/kyb65">@kyb65</a></sub></td>
    <td align="center" width="190"><a href="https://github.com/jinwon0107"><img src="https://github.com/jinwon0107.png" width="80" alt="최진원" /></a><br/><b>최진원</b><br/><sub>Backend Developer</sub><br/><sub><a href="https://github.com/jinwon0107">@jinwon0107</a></sub></td>
  </tr>
</table>

### 2차 — 서비스 고도화 및 운영

<table>
  <tr>
    <th align="left" colspan="3">Frontend</th>
  </tr>
  <tr>
    <td align="center" width="190"><a href="https://github.com/u-zzn"><img src="https://github.com/u-zzn.png" width="80" alt="정유진" /></a><br/><b>정유진</b><br/><sub>Frontend Lead & PM</sub><br/><sub><a href="https://github.com/u-zzn">@u-zzn</a></sub></td>
    <td align="center" width="190"><a href="https://github.com/odukong"><img src="https://github.com/odukong.png" width="80" alt="오수빈" /></a><br/><b>오수빈</b><br/><sub>Frontend Developer</sub><br/><sub><a href="https://github.com/odukong">@odukong</a></sub></td>
    <td align="center" width="190"><a href="https://github.com/Sohyunnnn"><img src="https://github.com/Sohyunnnn.png" width="80" alt="박소현" /></a><br/><b>박소현</b><br/><sub>Frontend Developer</sub><br/><sub><a href="https://github.com/Sohyunnnn">@Sohyunnnn</a></sub></td>
  </tr>
</table>

<table>
  <tr>
    <th align="left" colspan="1">Backend</th>
  </tr>
  <tr>
    <td align="center" width="190"><a href="https://github.com/euntaek4187"><img src="https://github.com/euntaek4187.png" width="80" alt="최은택" /></a><br/><b>최은택</b><br/><sub>Backend Lead & PM & Infra</sub><br/><sub><a href="https://github.com/euntaek4187">@euntaek4187</a></sub></td>
  </tr>
</table>

<br/>

<div align="center">
<sub>서비스 기술 문의 ddingsroom2025@gmail.com &nbsp;|&nbsp; 운영 문의 명지대학교 학생지원팀</sub>
</div>
