# Dohoon Kwak

https://kdohoon.github.io/

| 파일 | 내용 |
|---|---|
| `index.html` | 첫 화면: 프로필, 소개, 소식, 논문 |
| `experience.html` | 이력 |
| `claps.html`, `guide-or-disturb.html`, `vr-snowboard.html` | 논문별 설명 |
| `Dohoon_Kwak_CV.pdf` | 메뉴의 CV를 누르면 열리는 파일 |
| `style.css` | 색, 글꼴, 간격 |
| `images/` | 사진과 논문 그림 |

## 고치는 법

GitHub에서 파일을 열고 연필 버튼을 눌러 고친 뒤 커밋하면 몇 분 안에 홈페이지에 반영됩니다.

- **CV:** 새 PDF를 `Dohoon_Kwak_CV.pdf`라는 같은 이름으로 덮어씁니다.
- **소식:** `index.html`의 `<section class="news">`에서 `<li>` 한 줄을 복사해 맨 위에 붙이고 날짜와 문장을 바꿉니다.
- **새 논문:** `index.html`에서 `<article class="paper">`부터 `</article>`까지 한 묶음을 복사해 내용을 바꿉니다. 작은 그림은 가로 660, 세로 414 크기로 `images/`에 넣습니다. 설명 페이지는 기존 논문 페이지 하나를 복사해 고칩니다.
- **프로필:** 소개 글과 연락처는 `index.html`의 `<section class="intro">`에 있습니다. 사진은 `images/photo.jpg`를 같은 이름의 새 사진으로 바꿉니다.
- **논문 그림:** `guide-*.svg`와 `snowboard-*.svg`는 초록을 바탕으로 만든 설명용 그림입니다. 논문에 실린 그림이 있으면 그 그림으로 바꾸면 됩니다.
- **공유 그림:** 링크를 보낼 때 나오는 그림은 `images/share.jpg`이고, 논문 페이지는 `images/share-*.jpg`입니다.
- **색:** `style.css` 맨 위의 `--accent`를 바꾸면 링크와 강조색이 함께 바뀝니다.
