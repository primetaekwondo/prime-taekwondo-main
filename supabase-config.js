
/* Supabase Project URL and publishable key.
   Never put a service_role key in this file. */

window.PRIME_SUPABASE_SETTINGS = {
  url: "https://opxfrdqfzkzpepfecnvi.supabase.co",
  publishableKey: "sb_publishable_amH_D4DdxwzdvZbUBYEivg_YficK8qK"
};

window.createPrimeSupabaseClient = function (scope = 'default') {
  const settings = window.PRIME_SUPABASE_SETTINGS || {};
  const url = String(settings.url || "").trim().replace(/\/+$/, "");
  const publishableKey = String(settings.publishableKey || "").trim();

  if (
    !window.supabase ||
    !url ||
    !publishableKey ||
    url.includes("YOUR_PROJECT_REF") ||
    publishableKey.includes("YOUR_") ||
    !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(url)
  ) {
    return null;
  }

  if (scope === 'member') {
    if (!window.__primeSupabaseMemberClient) {
      window.__primeSupabaseMemberClient =
        window.supabase.createClient(url, publishableKey, {
          auth: {
            storageKey: 'prime-taekwondo-member-auth',
            storage: window.localStorage,
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          }
        });
    }
    return window.__primeSupabaseMemberClient;
  }

  if (!window.__primeSupabaseClient) {
    window.__primeSupabaseClient =
      window.supabase.createClient(url, publishableKey, {
        auth: {
          storage: window.localStorage,
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
  }

  return window.__primeSupabaseClient;
};
