import { NavLink, Outlet } from 'react-router-dom'
import './AppLayout.css'

const menuItems = [
  { to: '/', label: '대시보드', icon: '📊', end: true },
  { to: '/orders', label: '수주관리', icon: '🧾' },
  { to: '/production-plan', label: '생산계획', icon: '🗓️' },
  { to: '/inventory', label: '재고현황', icon: '📦' },
  { to: '/equipment', label: '설비 가동 모니터링', icon: '🏭' },
  { to: '/production-record', label: '생산실적 등록', icon: '📝' },
]

function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-mark">ERP</span>
          <span className="logo-sub">/ MES Portfolio</span>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => 'nav-item' + (isActive ? ' nav-item-active' : '')}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">포트폴리오 프로젝트 · 2026</div>
      </aside>
      <div className="app-main">
        <header className="app-header">
          <div className="breadcrumb">ERP / MES 통합 관제 시스템 (예시)</div>
          <div className="header-user">박상혁 · 사원</div>
        </header>
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
