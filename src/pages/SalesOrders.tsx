import { salesOrders } from '../data/mockData'

function statusBadge(status: string) {
  if (status === '출하완료') return <span className="badge badge-ok">{status}</span>
  if (status === '생산중') return <span className="badge badge-info">{status}</span>
  return <span className="badge badge-warn">{status}</span>
}

function SalesOrders() {
  return (
    <div>
      <h1 className="page-title">수주관리</h1>
      <p className="page-desc">고객 주문(수주) 목록입니다. ERP의 영업 모듈에 해당합니다.</p>

      <div className="panel">
        <div className="panel-title">수주 목록</div>
        <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>수주번호</th>
              <th>고객사</th>
              <th>품목</th>
              <th>수량</th>
              <th>납기일</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {salesOrders.map((o) => (
              <tr key={o.orderNo}>
                <td>{o.orderNo}</td>
                <td>{o.customer}</td>
                <td>{o.product}</td>
                <td>{o.qty.toLocaleString()}</td>
                <td>{o.dueDate}</td>
                <td>{statusBadge(o.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}

export default SalesOrders
