import { productionPlans } from '../data/mockData'

function ProductionPlan() {
  return (
    <div>
      <h1 className="page-title">생산계획</h1>
      <p className="page-desc">수주를 기반으로 수립된 생산계획입니다. 계획 수량 대비 실제 생산 진행률을 보여줍니다.</p>

      <div className="panel">
        <div className="panel-title">생산계획 목록</div>
        <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>계획번호</th>
              <th>품목</th>
              <th>라인</th>
              <th>계획수량</th>
              <th>생산수량</th>
              <th>진행률</th>
              <th>기간</th>
            </tr>
          </thead>
          <tbody>
            {productionPlans.map((p) => {
              const rate = Math.round((p.producedQty / p.planQty) * 100)
              return (
                <tr key={p.planNo}>
                  <td>{p.planNo}</td>
                  <td>{p.product}</td>
                  <td>{p.line}</td>
                  <td>{p.planQty.toLocaleString()}</td>
                  <td>{p.producedQty.toLocaleString()}</td>
                  <td>{rate}%</td>
                  <td>{p.startDate} ~ {p.endDate}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}

export default ProductionPlan
