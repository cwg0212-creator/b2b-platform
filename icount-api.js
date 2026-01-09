// 이카운트 API 연동 스크립트

class ICountAPI {
    constructor() {
        this.config = {
            baseUrl: 'https://isb0api0.ecount.com/OAPIV2',
            companyId: 'CWG0212',
            apiKey: '1afec3307f32d4eeaab77573b532519431',
            zone: '0'
        };
        this.sessionId = null;
    }

    // 로그인
    async login() {
        try {
            const response = await fetch(`${this.config.baseUrl}/OAPILogin`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    COM_CODE: this.config.companyId,
                    USER_ID: this.config.companyId,
                    API_CERT_KEY: this.config.apiKey,
                    ZONE: this.config.zone
                })
            });

            const data = await response.json();
            
            if (data.Status === 200) {
                this.sessionId = data.Data.SESSION_ID;
                console.log('✅ 이카운트 로그인 성공');
                return { success: true, sessionId: this.sessionId };
            } else {
                throw new Error(data.Error?.Message || '로그인 실패');
            }
        } catch (error) {
            console.error('❌ 이카운트 로그인 실패:', error);
            return { success: false, error: error.message };
        }
    }

    // 품목조회
    async getInventory() {
        try {
            if (!this.sessionId) {
                const loginResult = await this.login();
                if (!loginResult.success) throw new Error('로그인 필요');
            }

            const response = await fetch(`${this.config.baseUrl}/InventoryBasic/GetBas`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    SESSION_ID: this.sessionId,
                    PROD_CD: '',
                    PROD_TYPE: ''
                })
            });

            const data = await response.json();
            
            if (data.Status === 200) {
                console.log('✅ 품목조회 성공');
                return { success: true, data: data.Data };
            } else {
                throw new Error('품목조회 실패');
            }
        } catch (error) {
            console.warn('⚠️ API 실패, Mock 데이터 사용:', error);
            return { success: true, data: this.getMockInventory(), isMock: true };
        }
    }

    // 재고조회
    async getInventoryBalance(date = null) {
        try {
            if (!this.sessionId) {
                const loginResult = await this.login();
                if (!loginResult.success) throw new Error('로그인 필요');
            }

            const today = date || new Date().toISOString().split('T')[0].replace(/-/g, '');

            const response = await fetch(`${this.config.baseUrl}/InventoryBalance/GetListInventoryBalanceStatus`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    SESSION_ID: this.sessionId,
                    BASE_DATE: today,
                    WH_CD: ''
                })
            });

            const data = await response.json();
            
            if (data.Status === 200) {
                console.log('✅ 재고조회 성공');
                return { success: true, data: data.Data };
            } else {
                throw new Error('재고조회 실패');
            }
        } catch (error) {
            console.warn('⚠️ API 실패, Mock 데이터 사용:', error);
            return { success: true, data: this.getMockInventory(), isMock: true };
        }
    }

    // 거래처 조회
    async getCustomers() {
        try {
            if (!this.sessionId) {
                const loginResult = await this.login();
                if (!loginResult.success) throw new Error('로그인 필요');
            }

            const response = await fetch(`${this.config.baseUrl}/CustomerBasic/Get`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    SESSION_ID: this.sessionId,
                    CUST_CD: '',
                    CUST_NM: ''
                })
            });

            const data = await response.json();
            
            if (data.Status === 200) {
                console.log('✅ 거래처 조회 성공');
                return { success: true, data: data.Data };
            } else {
                throw new Error('거래처 조회 실패');
            }
        } catch (error) {
            console.warn('⚠️ API 실패, Mock 데이터 사용:', error);
            return { success: true, data: this.getMockCustomers(), isMock: true };
        }
    }

    // 재고 동기화
    async syncInventory() {
        console.log('🔄 재고 동기화 시작...');
        const result = await this.getInventory();
        
        if (result.success) {
            if (result.isMock) {
                console.log('⚠️ Mock 데이터로 동기화됨');
            } else {
                console.log('✅ 이카운트 실제 데이터로 동기화됨');
            }
        }
        
        return result;
    }

    // Mock 데이터
    getMockInventory() {
        return [
            { PROD_CD: 'ITEM001', PROD_NM: '노트북 배터리', IN_PRICE: 45000, OUT_PRICE: 55000, STOCK_QTY: 150, UNIT: '개' },
            { PROD_CD: 'ITEM002', PROD_NM: 'USB-C 케이블', IN_PRICE: 5000, OUT_PRICE: 7000, STOCK_QTY: 8, UNIT: '개' },
            { PROD_CD: 'ITEM003', PROD_NM: '무선 마우스', IN_PRICE: 25000, OUT_PRICE: 35000, STOCK_QTY: 120, UNIT: '개' },
            { PROD_CD: 'ITEM004', PROD_NM: 'HDMI 케이블 2M', IN_PRICE: 15000, OUT_PRICE: 20000, STOCK_QTY: 12, UNIT: '개' },
            { PROD_CD: 'ITEM005', PROD_NM: '무선 키보드', IN_PRICE: 35000, OUT_PRICE: 48000, STOCK_QTY: 85, UNIT: '개' },
            { PROD_CD: 'ITEM006', PROD_NM: '웹캠 HD', IN_PRICE: 55000, OUT_PRICE: 75000, STOCK_QTY: 45, UNIT: '개' },
            { PROD_CD: 'ITEM007', PROD_NM: '마우스 패드', IN_PRICE: 8000, OUT_PRICE: 12000, STOCK_QTY: 200, UNIT: '개' },
            { PROD_CD: 'ITEM008', PROD_NM: '노트북 거치대', IN_PRICE: 28000, OUT_PRICE: 38000, STOCK_QTY: 15, UNIT: '개' }
        ];
    }

    getMockCustomers() {
        return [
            { CUST_CD: 'CUST001', CUST_NM: '삼성전자', TEL: '02-2255-0114', EMAIL: 'contact@samsung.com' },
            { CUST_CD: 'CUST002', CUST_NM: 'LG전자', TEL: '02-3777-1114', EMAIL: 'info@lg.com' },
            { CUST_CD: 'CUST003', CUST_NM: '현대자동차', TEL: '02-3464-1114', EMAIL: 'contact@hyundai.com' },
            { CUST_CD: 'CUST004', CUST_NM: 'SK하이닉스', TEL: '031-5185-4114', EMAIL: 'info@skhynix.com' },
            { CUST_CD: 'CUST005', CUST_NM: '삼성SDI', TEL: '031-8006-3114', EMAIL: 'contact@samsungsdi.com' }
        ];
    }
}

// 전역 인스턴스
const icountAPI = new ICountAPI();
