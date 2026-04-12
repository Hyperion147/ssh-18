import { supabase } from '../lib/supabase';
import type {
  LoginCredentials,
  SignupCredentials,
  ResetPasswordRequest,
  UpdatePasswordRequest,
  User,
  AuthError,
} from '../types/auth';

class AuthService {
  /**
   * Sign up a new user
   */
  async signup(credentials: SignupCredentials): Promise<User> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: {
          data: {
            name: credentials.name,
          },
        },
      });

      if (error) throw error;
      if (!data.user) throw new Error('User creation failed');

      return {
        id: data.user.id,
        email: data.user.email!,
        name: credentials.name,
        createdAt: data.user.created_at,
        updatedAt: data.user.updated_at || data.user.created_at,
      };
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Sign in an existing user
   */
  async login(credentials: LoginCredentials): Promise<User> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      if (error) throw error;
      if (!data.user) throw new Error('Login failed');

      return {
        id: data.user.id,
        email: data.user.email!,
        name: data.user.user_metadata?.name,
        avatar: data.user.user_metadata?.avatar,
        createdAt: data.user.created_at,
        updatedAt: data.user.updated_at || data.user.created_at,
      };
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Sign out the current user
   */
  async logout(): Promise<void> {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get the current user
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      // First check if a local session exists — avoids a network call when there's no session
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return null;

      // Validate the session token with Supabase
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error) throw error;
      if (!user) return null;

      return {
        id: user.id,
        email: user.email!,
        name: user.user_metadata?.name,
        avatar: user.user_metadata?.avatar,
        createdAt: user.created_at,
        updatedAt: user.updated_at || user.created_at,
      };
    } catch (error: any) {
      return null;
    }
  }

  /**
   * Request password reset email
   */
  async requestPasswordReset(request: ResetPasswordRequest): Promise<void> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(request.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Update user password
   */
  async updatePassword(request: UpdatePasswordRequest): Promise<void> {
    try {
      if (request.password !== request.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      const { error } = await supabase.auth.updateUser({
        password: request.password,
      });

      if (error) throw error;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Sign in with OAuth provider
   */
  async signInWithProvider(provider: 'google' | 'facebook'): Promise<void> {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) throw error;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Handle authentication errors
   */
  private handleError(error: any): AuthError {
    const authError: AuthError = {
      message: error.message || 'An unexpected error occurred',
      code: error.code,
      status: error.status,
    };

    // Customize error messages
    if (error.message?.includes('Invalid login credentials')) {
      authError.message = 'Invalid email or password';
    } else if (error.message?.includes('Email not confirmed')) {
      authError.message = 'Please verify your email address';
    } else if (error.message?.includes('User already registered')) {
      authError.message = 'An account with this email already exists';
    }

    return authError;
  }
}

export const authService = new AuthService();
