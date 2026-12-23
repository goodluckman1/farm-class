# 농업기계 수업 페이지 구조

| 위치 | 내용 |
|---|---|
| `machine/index.html` | 전체 차시 목록. 새 차시는 `LESSONS`에 한 줄 더하기 |
| `machine/config.js` | 학생 제출용 주소. 한 번만 넣으면 모든 차시에 적용 |
| `machine/send.js` | 모든 차시가 함께 쓰는 "기록 보내기" |
| `forklift/` | 1회차. 학습지 QR이 이 주소라서 옮기면 안 됨 |
| `machine/2/`, `machine/3/` … | 2회차부터 여기에 추가 |

## 새 차시 추가
1. `machine/2/index.html`을 만들고 `lesson` 값을 `2회차`로 적습니다.
2. `machine/index.html`의 `LESSONS`에 추가합니다.
   `{ unit:'지게차', no:'2회차', title:'제목', desc:'설명', link:'2/', img:'' },`
3. 교사용 기록 화면 `설정`에서 같은 이름의 회차를 추가하고 `제출받기`를 켭니다.

학년·반·번호·이름 칸은 `send.js`가 자동으로 넣습니다. 학년은 목록에서 고릅니다. 사진 칸은 `fields`에 `photo: true`를 적으면 생깁니다(최대 3개).

공개 저장소입니다. 학생 자료, 교사용 주소, 제출 코드는 올리지 마세요.
