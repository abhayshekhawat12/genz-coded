/**
 * auth.js
 * Supabase Authentication and Session Management
 */

(function () {
  'use strict';

  // State
  window.genz_auth = {
    client: null,
    session: null,
    user: null,
    initialized: false
  };

  // Helper to load environment variables from .env file
  async function loadEnv() {
    try {
      const res = await fetch('.env');
      if (!res.ok) throw new Error('No .env file found');
      const text = await res.text();
      const env = {};
      text.split('\n').forEach(line => {
        const parts = line.split('=');
        if (parts.length >= 2) {
          const key = parts[0].trim();
          const val = parts.slice(1).join('=').trim().replace(/^['"]|['"]$/g, '');
          env[key] = val;
        }
      });
      return env;
    } catch (e) {
      console.warn('Could not fetch .env file, fallback to window.env', e);
      return window.env || {};
    }
  }

  // Initialize Supabase Client
  async function initSupabase() {
    if (window.genz_auth.initialized) return;
    
    const env = await loadEnv();
    const supabaseUrl = env['VITE_SUPABASE_URL'];
    const supabaseKey = env['VITE_SUPABASE_ANON_KEY'];

    if (!supabaseUrl || !supabaseKey) {
      console.error('Supabase URL or Anon Key missing! Authentication will not work.');
      showAuthErrorWarning();
      return;
    }

    if (!window.supabase) {
      console.error('Supabase JS SDK not loaded!');
      return;
    }

    const client = window.supabase.createClient(supabaseUrl, supabaseKey);
    window.genz_auth.client = client;
    window.genz_auth.initialized = true;

    // Listen for auth state changes
    client.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth event:', event);
      window.genz_auth.session = session;
      window.genz_auth.user = session ? session.user : null;

      if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
        if (session) {
          await syncProfileToDB(session.user);
        }
      }

      // Dispatch custom event to notify UI components
      window.dispatchEvent(new CustomEvent('genz:auth-state-changed', {
        detail: { event, session, user: window.genz_auth.user }
      }));
    });
  }

  // Warning when keys are missing
  function showAuthErrorWarning() {
    console.warn("⚠️ Supabase is not configured. Please create a .env file with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable Google Login!");
  }

  // Trigger Google Login
  window.loginWithGoogle = async function () {
    const client = window.genz_auth.client;
    if (!client) {
      alert("Supabase client is not initialized. Check your .env configuration.");
      return;
    }
    try {
      const { data, error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + window.location.pathname
        }
      });
      if (error) throw error;
    } catch (err) {
      console.error("Google Login Error:", err.message);
      alert("Unable to sign you in right now. Please try again.");
    }
  };

  // Trigger Logout
  window.logoutGoogle = async function () {
    const client = window.genz_auth.client;
    if (!client) return;
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
      if (window.showToast) window.showToast('Successfully logged out.');
      // Refresh to clear sensitive local state if needed
      window.location.reload();
    } catch (err) {
      console.error("Logout Error:", err.message);
      alert("Error logging out.");
    }
  };

  // Sync profile data to DB on login
  async function syncProfileToDB(user) {
    const client = window.genz_auth.client;
    if (!client || !user) return;

    try {
      // Basic profile payload from Google
      const payload = {
        id: user.id,
        email: user.email,
        full_name: user.user_metadata?.full_name || '',
        avatar_url: user.user_metadata?.avatar_url || '',
        last_login: new Date().toISOString()
      };

      // Upsert basic data
      const { error } = await client.from('profiles').upsert(payload, { onConflict: 'id' });
      if (error) {
        // Table might not exist yet, just log
        console.warn("Could not upsert profile. Ensure 'profiles' table exists.", error.message);
      }
    } catch (err) {
      console.error("Profile sync error:", err);
    }
  }
  
  // Expose initialization
  window.initAuth = initSupabase;
})();
