import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from './store';

export const hubs = ['Lagos', 'Abuja', 'Port Harcourt'];
export const routes = ['/dashboard', '/cashbook', '/general-ledger', '/assets', '/staff-payroll', '/inventory', '/payment-requisitions', '/petty-cash', '/tax-compliance', '/invoices', '/reports', '/settings', '/demo-test'];

type ModuleRecord = { id: string; label: string; status: 'Active' | 'Pending' | 'Flagged' };
const recordsByModule: Record<string, ModuleRecord[]> = Object.fromEntries(
  routes.filter((r) => r !== '/demo-test').map((r) => [r, Array.from({ length: 8 }).map((_, i) => ({ id: `${r}-${i + 1}`, label: `${r.replace('/', '').replace('-', ' ')} record ${i + 1}`, status: i % 3 === 0 ? 'Pending' : i % 5 === 0 ? 'Flagged' : 'Active' }))]),
);

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Module'],
  endpoints: (builder) => ({
    getModuleData: builder.query<{ records: ModuleRecord[]; total: number }, string>({
      async queryFn(path, api) {
        const state = (api.getState() as RootState).demo;
        await new Promise((r) => setTimeout(r, state.delay));
        if (state.error) return { error: { status: 500, data: 'Simulated API failure' } };
        const base = recordsByModule[path] ?? [];
        const filtered = base.filter((item) => state.role !== 'Hub Manager' || item.id.includes('1') || item.id.includes('2'));
        return { data: { records: state.empty || state.loading ? [] : filtered, total: filtered.length } };
      },
      providesTags: (_r, _e, path) => [{ type: 'Module', id: path }],
    }),
  }),
});

export const { useGetModuleDataQuery } = baseApi;
