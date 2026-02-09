import { NavLink } from 'react-router-dom'
import styled from 'styled-components';

const Sidebar = styled.aside<{ collapsed: boolean }>`
  width: ${({ collapsed }) => (collapsed ? "80px" : "256px")};
  background: var(--sidebar-bg);
  color: var(--text-primary);
  transition: width 0.3s ease;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100%;
  z-index: 100;
  left: 0;
  top: 0;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
`;

const Logo = styled.div<{ collapsed: boolean }>`
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: ${({ collapsed }) => (collapsed ? "center" : "flex-start")};
  padding-left: ${({ collapsed }) => (collapsed ? "0" : "24px")};
  font-size: 20px;
  font-weight: bold;
  background: rgba(255, 255, 255, 0.1);
  margin-bottom: 16px;
  transition: all 0.3s;

  span {
    opacity: ${({ collapsed }) => (collapsed ? 0 : 1)};
    transition: opacity 0.2s;
    white-space: nowrap;
  }
`;
const Menu = styled.nav`
  flex: 1;
  padding: 16px 10px;

`;

const MenuItem = styled(NavLink)`
  display: flex;
  align-items: center;
  padding: 12px 24px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s;
  position: relative;
  border-radius: 8px;

  &.active {
    color: #fff;
    background: #1890ff;
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      background: #fff;
    }
  }

  &:hover {
    color: var(--text-primary);
    background: rgba(255, 255, 255, 0.1);
  }

  span {
    margin-left: 16px;
    white-space: nowrap;
  }
`;

const CollapsedMenuItem = styled(MenuItem) <{ collapsed: boolean }>`
  justify-content: left;
  padding: 12px 10px;
  
  span {
    display: ${({ collapsed }) => (collapsed ? "none" : "inline")};
  }
`;

const SideBar = ({ collapsed }: { collapsed: boolean }) => {
    // const { user, logout } = useAuth();
    return (
        <Sidebar collapsed={collapsed}>
            <Logo collapsed={collapsed}>
                {collapsed ? "A" : <><span>Admin</span> Panel</>}
            </Logo>

            <Menu>
                <CollapsedMenuItem
                    to="/dashboard"
                    collapsed={collapsed}
                    className={({ isActive }) => (isActive ? "active" : "")}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                    </svg>
                    <span>Dashboard</span>
                </CollapsedMenuItem>

                <CollapsedMenuItem
                    to="/editor"
                    collapsed={collapsed}
                    className={({ isActive }) => (isActive ? "active" : "")}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM9 14h6v2H9v-2zm0 4h6v2H9v-2zm3-8V4l6 6h-6z" />
                    </svg>
                    <span>Editor</span>
                </CollapsedMenuItem>

                <CollapsedMenuItem
                    to="/search"
                    collapsed={collapsed}
                    className={({ isActive }) => (isActive ? "active" : "")}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                    </svg>
                    <span>Search Data</span>
                </CollapsedMenuItem>
            </Menu>
        </Sidebar>
    )
}

export default SideBar