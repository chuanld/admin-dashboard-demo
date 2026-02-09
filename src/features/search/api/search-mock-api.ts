import { useMemo } from "react";
import { mockUsers, type User } from "../mock-data/user.mock";
import type { SearchParams, SearchResponse } from "./search-api.type";

// export function mockSearchUsers(
//   params: SearchParams
// ): Promise<SearchResponse<User>> {
//   const { keyword = "", role, page, pageSize } = params;
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       // import mock data
//       const lowerKeyword = keyword.toLowerCase();

//       const filteredUsers = useMemo(() => {
//         if (!lowerKeyword.trim()) return mockUsers;
//         mockUsers.filter((user: User) => {
//           return (
//             user.name.toLowerCase().includes(lowerKeyword) ||
//             user.email.toLowerCase().includes(lowerKeyword) ||
//             user.role.toLowerCase().includes(lowerKeyword)
//           );
//         });
//       }, [keyword, mockUsers]);

//       const start = (page - 1) * pageSize;
//       const paged = filteredUsers?.length !==0 ? filteredUsers?.slice(start, start + pageSize) : [];

//       //handle role filter
//       // const roleFiltered = role ? paged.filter(user => user.role === role) : paged;

//       resolve({
//         data: paged,
//         total: filteredUsers.length,
//       });
//     }, 1500); // simulate network delay
//   });
// }



/**
 * Mock API search users với filtering, pagination, và delay giả lập
 */
export function mockSearchUsers(
  params: SearchParams
): Promise<SearchResponse<User>> {
  const {
    keyword = "",
    role,
    page = 1,
    pageSize = 10,
  } = params;

  return new Promise((resolve) => {
    // Giả lập network delay (giảm xuống 300-800ms cho dev mượt hơn)
    setTimeout(() => {
      const lowerKeyword = keyword.trim().toLowerCase();

      // Lọc theo keyword (client-side filtering)
      let filtered = mockUsers;

      if (lowerKeyword) {
        filtered = mockUsers.filter((user) =>
          user.name.toLowerCase().includes(lowerKeyword) ||
          user.email.toLowerCase().includes(lowerKeyword) ||
          user.role.toLowerCase().includes(lowerKeyword)
        );
      }

      // Lọc thêm theo role nếu có
      if (role) {
        filtered = filtered.filter((user) => user.role === role);
      }

      const total = filtered.length;

      // Pagination
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const pagedData = filtered.slice(startIndex, endIndex);

      resolve({
        data: pagedData,
        total,
      });
    }, 600); // 600ms là mức delay hợp lý cho mock API
  });
}

export const fetchUsers = async ({ queryKey }: { queryKey: any[] }) => {
  const [, keyword, role, page, pageSize] = queryKey;

  return mockSearchUsers({
    keyword,
    role,
    page,
    pageSize,
  });
};
