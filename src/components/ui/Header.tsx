import styled from "styled-components";
import { useAuth } from "../../mocks/store/useAuth.mock"
import { useState } from "react";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";


const Header = styled.header<{ collapsed: boolean }>`       
  height: 64px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  position: fixed;
  top: 0;
  left: ${({ collapsed }: { collapsed: boolean }) => (collapsed ? "80px" : "256px")};
  right: 0;
  z-index: 99;
  transition: left 0.3s ease;
`;
const ToggleButton = styled.button`
  font-size: 18px;
  cursor: pointer;
  background: none;
  border: none;
  color: #333;
  padding: 8px;
  border-radius: 4px;
  &:hover {
    background: #f0f0f0;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
`;

const Avatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #1890ff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

const HeaderBar = ({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: React.Dispatch<React.SetStateAction<boolean>> }) => {
    const { user, logout } = useAuth()
  return (
    <Header collapsed={collapsed}>
        <ToggleButton onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </ToggleButton>

        <UserInfo>
          <span>Xin chào, <strong>{user?.name || user?.email}</strong></span>
          <Avatar>{user?.name?.[0]?.toUpperCase() || "A"}</Avatar>
          <button
            onClick={logout}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "14px",
              color: "#ff4d4f",
            }}
          >
            Đăng xuất
          </button>
        </UserInfo>
      </Header>
  )
}

export default HeaderBar