export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'user' | 'guest';
}

export const mockUsers: User[] = Array.from({ length: 500 }, (_, index) => ({
    id: index + 1,
    name: `User ${index + 1}`,
    email: `user${index + 1}@example.com`,
    role: index % 3 === 0 ? 'admin' : index % 3 === 1 ? 'user' : 'guest',
}));