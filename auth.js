// 인증 관리 스크립트

// 로그인 체크
function checkAuth(requiredRole = null) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        // 로그인하지 않은 경우
        window.location.href = 'index.html';
        return false;
    }
    
    // 역할 체크
    if (requiredRole && currentUser.role !== requiredRole) {
        alert('접근 권한이 없습니다.');
        logout();
        return false;
    }
    
    // 사용자 정보 표시
    const userInfoElement = document.getElementById('userInfo');
    if (userInfoElement) {
        userInfoElement.textContent = `${currentUser.name} (${currentUser.role === 'admin' ? '관리자' : '영업담당'})`;
    }
    
    return true;
}

// 로그아웃
function logout() {
    if (confirm('로그아웃 하시겠습니까?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

// 현재 사용자 정보 가져오기
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

// 권한 체크
function hasPermission(permission) {
    const user = getCurrentUser();
    if (!user) return false;
    
    // 관리자는 모든 권한
    if (user.role === 'admin') return true;
    
    // 영업담당 권한
    const salesPermissions = ['view_inventory', 'create_quote', 'view_own_quotes', 'create_order'];
    return salesPermissions.includes(permission);
}
