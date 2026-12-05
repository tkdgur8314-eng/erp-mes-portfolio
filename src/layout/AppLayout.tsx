import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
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
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  return (
    <div className="app-shell">
      <aside className={'sidebar' + (sidebarOpen ? ' sidebar-open' : '')}>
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
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
      <div className="app-main">
        <header className="app-header">
          <button
            type="button"
            className="menu-toggle"
            aria-label="메뉴 열기"
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            ☰
          </button>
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
