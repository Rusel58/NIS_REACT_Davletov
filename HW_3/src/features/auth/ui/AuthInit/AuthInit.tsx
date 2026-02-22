import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { selectAuthToken } from '../../model/selectors';
import { setInitialized } from '../../model/authSlice';
import { useMeQuery } from '../../api/authApi';

export function AuthInit({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const token = useAppSelector(selectAuthToken);
  const { isLoading, isSuccess, isError } = useMeQuery(undefined, { skip: !token });

  useEffect(() => {
    if (!token) {
      dispatch(setInitialized(true));
      return;
    }
    if (!isLoading && (isSuccess || isError)) {
      dispatch(setInitialized(true));
    }
  }, [token, isLoading, isSuccess, isError, dispatch]);

  return <>{children}</>;
}
