import styled from "styled-components";

export const PageContainer = styled.div`
  padding: 24px 20px;
  max-width: 960px;
  margin: 0 auto;
  min-height: 80vh;
`;

export const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 1.5rem 0;
  color: var(--text-primary, #111827);
`;

export const LoadingText = styled.div`
  margin: 1.5rem 0;
  color: #6b7280;
  font-style: italic;
`;

export const TotalInfo = styled.div`
  margin: 1.5rem 0 1rem;
  color: #4b5563;
  font-size: 1.1rem;

  strong {
    color: var(--text-primary, #111827);
  }
`;

export const NoResults = styled.div`
  color: #6b7280;
  font-size: 1.1rem;
  padding: 2rem 0;
  text-align: center;
`;

export const UserList = styled.div`
  margin-bottom: 2rem;
`;

export const UserItem = styled.div`
  padding: 16px 0;
  border-bottom: 1px solid #e5e7eb;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f9fafb;
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const UserName = styled.div`
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--text-primary, #111827);
  margin-bottom: 0.25rem;
`;

export const UserMeta = styled.div`
  color: #6b7280;
  font-size: 0.95rem;
`;

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 2rem;
`;

export const PageButton = styled.button<{ disabled: boolean }>`
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: 500;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #f3f4f6;
    border-color: #9ca3af;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: #f3f4f6;
  }
`;

export const PageInfo = styled.span`
  font-size: 1rem;
  color: #4b5563;
  min-width: 100px;
  text-align: center;
`;



// ──────────────────────────────────────────────
// Styled Components cho Filter Role
// ──────────────────────────────────────────────

export const RoleFilterWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

export const FilterLabel = styled.label`
  font-weight: 500;
  font-size: 1rem;
  color: var(--text-secondary, #4b5563);
  white-space: nowrap;
`;

export const RoleSelect = styled.select`
  padding: 10px 16px;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--text-primary, #111827);
  background-color: white;
  border: 1px solid var(--border-color, #d1d5db);
  border-radius: 8px;
  min-width: 180px;
  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none; /* ẩn arrow mặc định */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8.825L1.175 4 2.6 2.575l3.4 3.4 3.4-3.4L10.825 4z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 12px;

  &:focus {
    outline: none;
    border-color: var(--primary-color, #6366f1);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &:hover {
    border-color: #9ca3af;
  }

  option {
    background: white;
    color: #111827;
  }

  /* Dark mode support */
  @media (prefers-color-scheme: dark) {
    background-color: var(--bg-dark, #1f2937);
    color: var(--text-light, #f3f4f6);
    border-color: var(--border-dark, #374151);

    option {
      background: #1f2937;
      color: #f3f4f6;
    }
  }
`;


//styled children components 
// input
export const SearchInputWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px; // giới hạn chiều rộng tối đa để không bị quá rộng trên desktop
`;

export const SearchInputField = styled.input`
  width: 100%;
  padding: 12px 16px 12px 44px; // padding trái để dành chỗ icon search
  font-size: 1rem;
  line-height: 1.5;
  color: var(--text-primary, #111827);
  background-color: white;
  border: 1px solid var(--border-color, #d1d5db);
  border-radius: 10px;
  transition: all 0.2s ease;
  outline: none;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    border-color: var(--primary-color, #6366f1);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &:hover {
    border-color: #9ca3af;
  }

  /* Dark mode */
  @media (prefers-color-scheme: dark) {
    background-color: var(--bg-dark, #1f2937);
    color: var(--text-light, #f3f4f6);
    border-color: var(--border-dark, #374151);

    &::placeholder {
      color: #9ca3af;
    }
  }
`;

// Icon search (dùng SVG inline để không cần import thêm)
export const SearchIcon = styled.span`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  pointer-events: none;
  font-size: 1.1rem;
`;


//Pagination
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 2rem;
`;

export const PageNumber = styled.button<{ active?: boolean; dots?: boolean }>`
  min-width: 36px;
  height: 36px;
  padding: 0 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: ${(p) => (p.active ? '#6366f1' : 'white')};
  color: ${(p) => (p.active ? 'white' : '#374151')};
  font-weight: ${(p) => (p.active ? 600 : 400)};
  cursor: ${(p) => (p.dots ? 'default' : 'pointer')};
  pointer-events: ${(p) => (p.dots ? 'none' : 'auto')};

  &:hover:not(:disabled):not([data-dots]) {
    background: #f3f4f6;
    border-color: #9ca3af;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const ShowingInfo = styled.div`
  color: #6b7280;
  font-size: 0.95rem;
  margin: 1rem 0;
  text-align: center;
`;