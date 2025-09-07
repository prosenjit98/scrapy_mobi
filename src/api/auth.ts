import { createMutation } from 'react-query-kit';
import { api } from './client';

type LoginVariables = { email: string; password: string };
type SignupVariables = { name: string; email: string; password: string };
type MeResponse = { id: string; email: string; name?: string };

export const useLogin = createMutation({
  mutationFn: async (variables: LoginVariables) => {
    const { data } = await api.post('/auth/login', variables);
    return data as { token: string; user: MeResponse };
  },
});

export const useSignup = createMutation({
  mutationFn: async (variables: SignupVariables) => {
    const { data } = await api.post('/auth/signup', variables);
    return data as { token: string; user: MeResponse };
  },
});

// export const useMe = createQuery({
//   primaryKey: '/auth/me',
//   queryFn: async () => {
//     const { data } = await api.get('/auth/me');
//     return data as MeResponse;
//   },
// });
