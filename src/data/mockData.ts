// 포트폴리오용 가짜 데이터입니다. 나중에 실제 API(FastAPI 등) 연동으로 교체할 자리입니다.

export interface SalesOrder {
  orderNo: string
  customer: string
  product: string
  qty: number
  dueDate: string
  status: '접수' | '생산중' | '출하완료'
}

export const salesOrders: SalesOrder[] = [
  { orderNo: 'SO-2026-0912', customer: '대한모터스', product: '알루미늄 브라켓 A형', qty: 1200, dueDate: '2026-12-10', status: '생산중' },
  { orderNo: 'SO-2026-0913', customer: '한성산업', product: '스틸 프레임 B형', qty: 800, dueDate: '2026-12-12', status: '접수' },
  { orderNo: 'SO-2026-0914', customer: '케이원테크', product: '알루미늄 브라켓 A형', qty: 500, dueDate: '2026-12-08', status: '출하완료' },
  { orderNo: 'SO-2026-0915', customer: '대한모터스', product: '커버 플레이트 C형', qty: 2000, dueDate: '2026-12-20', status: '접수' },
]

export interface ProductionPlan {
  planNo: string
  product: string
  planQty: number
  producedQty: number
  startDate: string
  endDate: string
  line: string
}

export const productionPlans: ProductionPlan[] = [
  { planNo: 'PP-1201', product: '알루미늄 브라켓 A형', planQty: 1200, producedQty: 650, startDate: '2026-12-01', endDate: '2026-12-10', line: '1라인' },
  { planNo: 'PP-1202', product: '스틸 프레임 B형', planQty: 800, producedQty: 0, startDate: '2026-12-08', endDate: '2026-12-12', line: '2라인' },
  { planNo: 'PP-1203', product: '커버 플레이트 C형', planQty: 2000, producedQty: 300, startDate: '2026-12-03', endDate: '2026-12-20', line: '3라인' },
]

export interface InventoryItem {
  itemCode: string
  itemName: string
  type: '원자재' | '반제품' | '완제품'
  qty: number
  safetyQty: number
  unit: string
}

export const inventoryItems: InventoryItem[] = [
  { itemCode: 'MAT-001', itemName: '알루미늄 원판', type: '원자재', qty: 320, safetyQty: 500, unit: 'kg' },
  { itemCode: 'MAT-002', itemName: '스틸 코일', type: '원자재', qty: 1200, safetyQty: 800, unit: 'kg' },
  { itemCode: 'WIP-010', itemName: '브라켓 A형 (가공중)', type: '반제품', qty: 650, safetyQty: 0, unit: 'EA' },
  { itemCode: 'FG-100', itemName: '알루미늄 브라켓 A형', type: '완제품', qty: 180, safetyQty: 300, unit: 'EA' },
  { itemCode: 'FG-101', itemName: '스틸 프레임 B형', type: '완제품', qty: 50, safetyQty: 200, unit: 'EA' },
]

export interface Equipment {
  equipCode: string
  equipName: string
  line: string
  status: '가동중' | '정지' | '고장'
  utilToday: number // 당일 가동률 %
}

export const equipments: Equipment[] = [
  { equipCode: 'EQ-01', equipName: 'CNC 가공기 #1', line: '1라인', status: '가동중', utilToday: 87 },
  { equipCode: 'EQ-02', equipName: 'CNC 가공기 #2', line: '1라인', status: '정지', utilToday: 42 },
  { equipCode: 'EQ-03', equipName: '프레스기 #1', line: '2라인', status: '가동중', utilToday: 91 },
  { equipCode: 'EQ-04', equipName: '용접 로봇 #1', line: '3라인', status: '고장', utilToday: 12 },
  { equipCode: 'EQ-05', equipName: '도장 라인', line: '3라인', status: '가동중', utilToday: 76 },
]

export interface ProductionRecord {
  lotNo: string
  product: string
  process: string
  qty: number
  defectQty: number
  worker: string
  recordedAt: string
}

export const productionRecords: ProductionRecord[] = [
  { lotNo: 'LOT-26120501', product: '알루미늄 브라켓 A형', process: '가공', qty: 200, defectQty: 3, worker: '김현우', recordedAt: '2026-12-05 09:20' },
  { lotNo: 'LOT-26120502', product: '알루미늄 브라켓 A형', process: '검사', qty: 197, defectQty: 1, worker: '이수진', recordedAt: '2026-12-05 11:05' },
  { lotNo: 'LOT-26120503', product: '커버 플레이트 C형', process: '프레스', qty: 300, defectQty: 5, worker: '박준형', recordedAt: '2026-12-05 13:40' },
]

export const dashboardSummary = {
  todayProducedQty: 950,
  todayTargetQty: 1200,
  avgUtilRate: 74,
  defectRate: 1.8,
  activeEquipCount: 3,
  totalEquipCount: 5,
  pendingOrders: salesOrders.filter((o) => o.status !== '출하완료').length,
}
