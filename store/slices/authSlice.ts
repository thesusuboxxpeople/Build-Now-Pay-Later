import type { RootState } from '@/store';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthUserInfo {
  id: string;
  fullName?: string;
  phone?: string;
  email?: string;
  role?: 'buyer' | 'lister' | 'admin';
  dateOfBirth?: string; // Store as ISO string instead of Date object
  gender?: string;
  customerType?: 'buyer' | 'lister';
  profileComplete?: boolean;
  businessName?: string; // For property listers
  // Address fields
  streetAddress?: string;
  city?: string;
  region?: string;
  postalCode?: string;
  // Lister profile fields
  bio?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  accessToken?: string;
  refreshToken?: string;
  user?: AuthUserInfo;
  loading: boolean;
  error?: string;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: undefined,
  accessToken: undefined,
  refreshToken: undefined,
  loading: false,
  error: undefined,
};

export const loginWithPhone = createAsyncThunk(
  'auth/loginWithPhone',
  async (params: { phone: string; password: string }, { rejectWithValue }) => {
    try {
      // TODO: replace with real API call
      await new Promise((r) => setTimeout(r, 800));
      return {
        accessToken: 'demo_access_token',
        refreshToken: 'demo_refresh_token',
        user: {
          id: 'u_1',
          fullName: 'BNPL User',
          phone: params.phone,
          role: 'buyer' as const,
        },
      };
    } catch (e: any) {
      return rejectWithValue(e?.message || 'Login failed');
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  // TODO: call logout endpoint if needed
  await new Promise((r) => setTimeout(r, 200));
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setTokens: (
      state,
      action: PayloadAction<{ accessToken?: string; refreshToken?: string }>
    ) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = !!action.payload.accessToken;
    },
    setUser: (state, action: PayloadAction<AuthUserInfo | undefined>) => {
      state.user = action.payload;
    },
    updateUserProfile: (state, action: PayloadAction<Partial<AuthUserInfo>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    clearAuth: (state) => {
      state.isAuthenticated = false;
      state.accessToken = undefined;
      state.refreshToken = undefined;
      state.user = undefined;
      state.error = undefined;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginWithPhone.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(loginWithPhone.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.accessToken = payload.accessToken;
        state.refreshToken = payload.refreshToken;
        state.user = payload.user;
      })
      .addCase(loginWithPhone.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Login failed';
      })
      .addCase(logout.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.accessToken = undefined;
        state.refreshToken = undefined;
        state.user = undefined;
      });
  },
});

export const { setTokens, setUser, updateUserProfile, clearAuth } = authSlice.actions;

// Selectors
export const selectAuth = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectCurrentUser = (state: RootState) => state.auth.user;

export default authSlice.reducer;


