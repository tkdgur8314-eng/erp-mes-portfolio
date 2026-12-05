import { dashboardSummary, equipments } from '../data/mockData'

function Dashboard() {
  const d = dashboardSummary
  const achieveRate = Math.round((d.todayProducedQty / d.todayTargetQty) * 100)

  return (
    <div>
      <h1 className="page-title">대시보드</h1>
      <p className="page-desc">오늘 생산 현황을 한눈에 봅니다. (가짜 데이터 — 추후 실제 API 연동 예정)</p>

      <div className="card-row">
        <div className="stat-card">
          <div className="stat-label">금일 생산수량</div>
          <div className="stat-value">{d.todayProducedQty.toLocaleString()} EA</div>
          <div className="stat-sub">목표 {d.todayTargetQty.toLocaleString()} EA 중 {achieveRate}%</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">평균 설비 가동률</div>
          <div className="stat-value">{d.avgUtilRate}%</div>
          <div className="stat-sub">가동중 {d.activeEquipCount} / 전체 {d.totalEquipCount}대</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">금일 불량률</div>
          <div className="stat-value">{d.defectRate}%</div>
          <div className="stat-sub">전일 대비 -0.3%p</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">진행중인 수주</div>
          <div className="stat-value">{d.pendingOrders}건</div>
          <div className="stat-sub">출하완료 제외</div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">설비 현황 요약</div>
        <div className="equip-grid">
          {equipments.map((eq) => {
            const cls = eq.status === '가동중' ? 'run' : eq.status === '고장' ? 'fault' : 'stop'
            return (
              <div key={eq.equipCode} className={`equip-tile ${cls}`}>
                <div className="equip-name">{eq.equipName}</div>
                <div className="equip-meta">{eq.line} · {eq.status}</div>
                <div className="equip-util">{eq.utilToday}%</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
