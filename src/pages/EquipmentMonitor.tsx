import { equipments } from '../data/mockData'

function EquipmentMonitor() {
  return (
    <div>
      <h1 className="page-title">설비 가동 모니터링</h1>
      <p className="page-desc">MES 영역입니다. 설비별 실시간 상태와 당일 가동률을 보여줍니다.</p>

      <div className="panel">
        <div className="panel-title">설비 현황</div>
        <div className="equip-grid">
          {equipments.map((eq) => {
            const cls = eq.status === '가동중' ? 'run' : eq.status === '고장' ? 'fault' : 'stop'
            return (
              <div key={eq.equipCode} className={`equip-tile ${cls}`}>
                <div className="equip-name">{eq.equipName}</div>
                <div className="equip-meta">{eq.equipCode} · {eq.line}</div>
                <div className="equip-meta">상태: {eq.status}</div>
                <div className="equip-util">{eq.utilToday}%</div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">설비 목록 (표)</div>
        <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>설비코드</th>
              <th>설비명</th>
              <th>라인</th>
              <th>상태</th>
              <th>당일 가동률</th>
            </tr>
          </thead>
          <tbody>
            {equipments.map((eq) => (
              <tr key={eq.equipCode}>
                <td>{eq.equipCode}</td>
                <td>{eq.equipName}</td>
                <td>{eq.line}</td>
                <td>{eq.status}</td>
                <td>{eq.utilToday}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}

export default EquipmentMonitor
