import { useQuery } from '@tanstack/react-query';
import { accountApi } from '../api/accountApi';
import { ACCOUNT_QUERY_KEYS } from '../constants/account.constants';

export function useProfileQuery() {
  return useQuery({
    queryKey: ACCOUNT_QUERY_KEYS.PROFILE,
    queryFn: () => accountApi.getProfile(),
    staleTime: 5 * 60 * 1000,
  });
}
