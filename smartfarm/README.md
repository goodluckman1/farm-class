# 스마트팜 수업 페이지 구조

| 위치 | 내용 |
|---|---|
| `smartfarm/index.html` | 시설별 수업 목록. 새 수업은 `LESSONS`에 한 줄 더하기 |
| `smartfarm/plantyfarm/` | 플랜티팜 키우기 게임. `check.html`은 20분 수업용 체크 |
| `smartfarm/plantyfarm/config.js` | 기록을 받을 구글 시트 주소 |
| `smartfarm/gerbera/` | 거베라 온실 (만들면 여기에) |
| `smartfarm/mini/` | 소형 스마트팜 만들기 (만들면 여기에) |

## 새 수업 추가
1. 시설 폴더에 `index.html`을 넣습니다. 예: `smartfarm/gerbera/index.html`
2. `smartfarm/index.html`의 `LESSONS`에서 그 수업의 `link`를 채웁니다. 예: `link:'gerbera/'`

공개 저장소입니다. 학생 자료, 교사용 비밀번호는 올리지 마세요.
