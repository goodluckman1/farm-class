# 농업기계 수업 페이지 구조

| 위치 | 내용 |
|---|---|
| `machine/index.html` | 전체 차시 목록. 새 차시는 `LESSONS`에 한 줄 더하기 |
| `machine/config.js` | 학생 제출용 주소. 한 번만 넣으면 모든 차시에 적용 |
| `machine/send.js` | 모든 차시가 함께 쓰는 "기록 보내기" |
| `machine/check.js` | 2회차부터 넣는 "마지막 확인". 고르기, 순서, 사진 찾기 문제 |
| `machine/lesson.css` | 2회차부터 함께 쓰는 화면 모양 |
| `machine/quiz.js` | 틀리면 뒤에서 다시 나오는 문제 묶음. 문제는 각 회차의 `questions.js` |
| `machine/keep.js` | 하던 곳을 이 기기에 7일 동안 기억 |
| `machine/draw.js` | 직접 그린 지게차와 작업장치 그림 |
| `forklift/` | 1회차. 학습지 QR이 이 주소라서 옮기면 안 됨 |
| `machine/2/`, `machine/3/` … | 2회차부터 여기에 추가 |

## 새 차시 추가
1. `machine/2/index.html`을 만들고 `lesson` 값을 `2회차`로 적습니다.
2. `machine/index.html`의 `LESSONS`에 추가합니다.
   `{ unit:'지게차', no:'2회차', title:'제목', desc:'설명', link:'2/', img:'' },`
3. 교사용 기록 화면 `설정`에서 같은 이름의 회차를 추가하고 `제출받기`를 켭니다.

학년·반·번호·이름 칸은 `send.js`가 자동으로 넣습니다. 학년은 목록에서 고릅니다. 2회차부터는 사진을 받지 않고 `extra`로 마지막 확인 결과를 보냅니다. (사진 칸은 1회차에서만 씁니다.)

마지막 확인은 `check.js`를 불러온 뒤 `FarmCheck.mount`에 문제만 적으면 됩니다. 사용법은 파일 맨 위에 있습니다.

공개 저장소입니다. 학생 자료, 교사용 주소, 제출 코드는 올리지 마세요.
