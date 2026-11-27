import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../../api/auth.api';
import { ROLES } from '../../constants/roles';

const AUTH_STORAGE_KEY = 'authState';
const AuthContext = createContext(null);

function persistAuthState(state) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
}

function clearAuthState() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

const normalizeRole = (role) => {
  let value = String(role || '').toLowerCase().trim();

  if (value.startsWith('role_')) {
    value = value.substring(5);
  }

  switch (value) {
    case 'doctor':
    case 'provider':
      return ROLES.DOCTOR;

    case 'admin':
    case 'hospital_admin':
      return ROLES.HOSPITAL_ADMIN;

    case 'super_admin':
      return ROLES.SUPER_ADMIN;

    case 'patient':
    default:
      return ROLES.PATIENT;
  }
};

const getInitialAuthState = () => {
  try {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!saved) {
      return null;
    }

    const parsed = JSON.parse(saved);
    if (!parsed?.token || !parsed?.userId || !parsed?.role) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [initialAuthState] = useState(getInitialAuthState);
  const [authState, setAuthState] = useState(initialAuthState);
  const [isLoading, setIsLoading] = useState(() => Boolean(initialAuthState?.token));

  useEffect(() => {
    if (!initialAuthState?.token) return undefined;

    let active = true;
    authApi.getMe()
      .then((context) => {
        if (!active) return;
        const restoredState = {
          ...initialAuthState,
          patientId: context.patientId || null,
          doctorId: context.doctorId || null,
          adminId: context.adminId || null,
        };
        persistAuthState(restoredState);
        setAuthState(restoredState);
      })
      .catch(() => {
        clearAuthState();
        if (active) setAuthState(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => { active = false; };
  }, [initialAuthState]);

  const signIn = async (identifier, password) => {
    setIsLoading(true);

    try {
      const trimmedIdentifier = identifier.trim();

      const loginResponse = await authApi.login({
        identifier: trimmedIdentifier,
        password,
      });

      const normalizedRole = normalizeRole(loginResponse.role);
      const temporaryState = {
        token: loginResponse.token,
        userId: loginResponse.userId,
        role: normalizedRole,
      };
      persistAuthState(temporaryState);

      const context = await authApi.getMe();
      const patientId = context.patientId || null;
      const doctorId = context.doctorId || null;
      const adminId = context.adminId || null;

      const newAuthState = {
        ...temporaryState,
        token: loginResponse.token,
        userId: loginResponse.userId,
        role: normalizedRole,
        patientId,
        doctorId,
        adminId,
        email: trimmedIdentifier.includes('@') ? trimmedIdentifier : '',
        name: '',
      };

      persistAuthState(newAuthState);
      setAuthState(newAuthState);

      return {
        error: null,
        user: {
          id: loginResponse.userId,
          role: normalizedRole,
          patientId,
          doctorId,
          adminId,
        },
      };
    } catch (error) {
      clearAuthState();
      setAuthState(null);
      return { error };
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    clearAuthState();
    setAuthState(null);
    setIsLoading(false);
  };

  // Computed user object for backward compatibility
  const user = authState
    ? {
        id: authState.userId || null,
        role: authState.role || null,
        patientId: authState.patientId || null,
        doctorId: authState.doctorId || null,
        adminId: authState.adminId || null,
        email: authState.email || '',
        name: authState.name || '',
        fayda_id: authState.fayda_id || '',
      }
    : null;

  return (
    <AuthContext.Provider
      value={{
        authState,
        user,
        token: authState?.token || null,
        userId: authState?.userId || null,
        role: authState?.role || null,
        patientId: authState?.patientId || null,
        doctorId: authState?.doctorId || null,
        adminId: authState?.adminId || null,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
}
