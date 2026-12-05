import { useState } from 'react'
import { productionRecords as initialRecords, type ProductionRecord } from '../data/mockData'

function ProductionRecord() {
  const [records, setRecords] = useState<ProductionRecord[]>(initialRecords)
  const [form, setForm] = useState({ product: '', process: '', qty: '', defectQty: '', worker: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.product || !form.process || !form.qty || !form.worker) return

    const newRecord: ProductionRecord = {
      lotNo: `LOT-${Date.now().toString().slice(-8)}`,
      product: form.product,
      process: form.process,
      qty: Number(form.qty),
      defectQty: Number(form.defectQty) || 0,
      worker: form.worker,
      recordedAt: new Date().toLocaleString('ko-KR'),
    }
    setRecords([newRecord, ...records])
    setForm({ product: '', process: '', qty: '', defectQty: '', worker: '' })
  }

  return (
    <div>
      <h1 className="page-title">생산실적 등록</h1>
      <p className="page-desc">현장 작업자가 생산 결과를 입력하는 화면입니다 (MES 실적등록). 지금은 화면 내 메모리에만 추가됩니다.</p>

      <div className="panel">
        <div className="panel-title">실적 입력</div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label>품목</label>
              <input name="product" value={form.product} onChange={handleChange} placeholder="예: 알루미늄 브라켓 A형" />
            </div>
            <div className="form-field">
              <label>공정</label>
              <input name="process" value={form.process} onChange={handleChange} placeholder="예: 가공, 검사, 프레스" />
            </div>
            <div className="form-field">
              <label>생산수량</label>
              <input name="qty" type="number" value={form.qty} onChange={handleChange} placeholder="0" />
            </div>
            <div className="form-field">
              <label>불량수량</label>
              <input name="defectQty" type="number" value={form.defectQty} onChange={handleChange} placeholder="0" />
            </div>
            <div className="form-field">
              <label>작업자</label>
              <input name="worker" value={form.worker} onChange={handleChange} placeholder="예: 박상혁" />
            </div>
          </div>
          <button type="submit" className="btn-primary">실적 등록</button>
        </form>
      </div>

      <div className="panel">
        <div className="panel-title">최근 실적</div>
        <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>LOT번호</th>
              <th>품목</th>
              <th>공정</th>
              <th>생산수량</th>
              <th>불량수량</th>
              <th>작업자</th>
              <th>등록시각</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.lotNo}>
                <td>{r.lotNo}</td>
                <td>{r.product}</td>
                <td>{r.process}</td>
                <td>{r.qty.toLocaleString()}</td>
                <td>{r.defectQty.toLocaleString()}</td>
                <td>{r.worker}</td>
                <td>{r.recordedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}

export default ProductionRecord
