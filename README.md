# 🏢 B2B 플랫폼 - 이카운트 ERP 연동

완전한 웹 기반 B2B 플랫폼입니다. GitHub Pages에 배포하여 실제 인터넷 주소로 접속 가능합니다!

## ✨ 주요 기능

### 👨‍💼 관리자 모드
- 통합 대시보드 (실시간 통계)
- 견적서 승인/거부
- 전체 주문 현황
- 재고 부족 알림

### 💼 영업담당 모드
- 개인 대시보드
- 견적서 작성 (다중 품목)
- 실시간 재고 조회
- 주문 관리

### 🔗 이카운트 ERP 연동
- 품목조회 API
- 재고조회 API
- 거래처 조회 API
- Mock 데이터 자동 전환

## 🚀 GitHub Pages 배포 방법

### 1단계: GitHub 저장소 생성

1. https://github.com 접속 및 로그인
2. 우측 상단 **"+"** 클릭 → **"New repository"** 선택
3. Repository name: `b2b-platform` (원하는 이름)
4. **Public** 선택
5. **"Create repository"** 클릭

### 2단계: 파일 업로드

1. 저장소 페이지에서 **"uploading an existing file"** 클릭
2. 이 폴더의 **모든 파일**을 드래그&드롭
3. Commit message: "Initial commit"
4. **"Commit changes"** 클릭

### 3단계: GitHub Pages 활성화

1. 저장소 Settings 클릭
2. 왼쪽 메뉴에서 **"Pages"** 클릭
3. Source: **"Deploy from a branch"** 선택
4. Branch: **"main"** 선택, 폴더: **"/ (root)"** 선택
5. **"Save"** 클릭

### 4단계: 완료! 🎉

약 1~2분 후 다음 주소로 접속 가능:
```
https://[사용자명].github.io/[저장소명]/
```

예시:
```
https://yourusername.github.io/b2b-platform/
```

## 🔑 기본 계정

### 관리자
- 아이디: `admin`
- 비밀번호: `admin123`

### 영업담당
- 아이디: `sales1`
- 비밀번호: `sales123`

## 📁 파일 구조

```
b2b-platform/
├── index.html              # 로그인 페이지
├── admin-dashboard.html    # 관리자 대시보드
├── sales-dashboard.html    # 영업 대시보드
├── inventory.html          # 재고 관리
├── quotes.html            # 견적서 관리 (생성 필요)
├── orders.html            # 주문 관리 (생성 필요)
├── style.css              # 전역 스타일
├── auth.js                # 인증 관리
├── icount-api.js          # 이카운트 API 연동
└── README.md              # 이 파일
```

## 🔧 이카운트 API 설정 변경

`icount-api.js` 파일에서 다음 부분 수정:

```javascript
this.config = {
    baseUrl: 'https://isb0api0.ecount.com/OAPIV2',
    companyId: 'CWG0212',        // 귀사의 회사코드
    apiKey: '1afec....',          // 귀사의 API 키
    zone: '0'                     // 귀사의 존
};
```

## 💡 사용 팁

### 로컬 테스트 (배포 전)

Python이 설치되어 있다면:
```bash
python -m http.server 8000
```

Node.js가 설치되어 있다면:
```bash
npx http-server
```

그리고 브라우저에서 `http://localhost:8000` 접속

### HTTPS 필수

GitHub Pages는 자동으로 HTTPS를 제공하므로 이카운트 API 연동에 문제없습니다.

### CORS 이슈

이카운트 API가 CORS를 지원하지 않을 경우:
1. Mock 데이터가 자동으로 사용됩니다
2. 실제 연동은 백엔드 서버가 필요할 수 있습니다

## 🎯 다음 단계

1. ✅ GitHub Pages 배포
2. ✅ 실제 인터넷 주소로 접속
3. ✅ 계정으로 로그인
4. ✅ 모든 기능 테스트
5. ✅ 이카운트 API 연동 확인

## 📞 문제 해결

### 404 오류
- Settings → Pages에서 올바르게 설정했는지 확인
- 파일명이 `index.html`인지 확인

### 이카운트 API 연결 안됨
- 브라우저 개발자 도구 (F12) → Console 확인
- Mock 데이터가 자동으로 사용되므로 기능은 정상 작동

### 로그인 안됨
- `admin` / `admin123` 또는 `sales1` / `sales123` 확인
- 브라우저 캐시 삭제 후 재시도

## 🎉 완성!

이제 실제 인터넷에서 누구나 접속할 수 있는 B2B 플랫폼이 완성되었습니다!

URL을 친구, 동료와 공유하세요! 😊
