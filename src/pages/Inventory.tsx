import { inventoryItems } from '../data/mockData'

function Inventory() {
  return (
    <div>
      <h1 className="page-title">재고현황</h1>
      <p className="page-desc">원자재/반제품/완제품 재고 수량입니다. 안전재고보다 적으면 부족 표시됩니다.</p>

      <div className="panel">
        <div className="panel-title">재고 목록</div>
        <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>품목코드</th>
              <th>품목명</th>
              <th>구분</th>
              <th>현재고</th>
              <th>안전재고</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {inventoryItems.map((it) => {
              const short = it.safetyQty > 0 && it.qty < it.safetyQty
              return (
                <tr key={it.itemCode}>
                  <td>{it.itemCode}</td>
                  <td>{it.itemName}</td>
                  <td>{it.type}</td>
                  <td>{it.qty.toLocaleString()} {it.unit}</td>
                  <td>{it.safetyQty > 0 ? `${it.safetyQty.toLocaleString()} ${it.unit}` : '-'}</td>
                  <td>
                    {short ? (
                      <span className="badge badge-danger">부족</span>
                    ) : (
                      <span className="badge badge-ok">정상</span>
                    )}
                  </td>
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

export default Inventory
