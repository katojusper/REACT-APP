/**
 * OAuth integration - Google/Apple sign-in.
 * Uses Supabase native OAuth (enable in Supabase Dashboard > Auth > Providers).
 * Falls back to Lovable cloud auth when available.
 */
import { createLovableAuth } from "@lovable.dev/cloud-auth-js";
import { supabase } from "@/integrations/supabase/client";

let cloudAuth: ReturnType<typeof createLovableAuth> | null = null;
try {
  cloudAuth = createLovableAuth();
} catch {
  cloudAuth = null;
}

type SignInOptions = {
  redirect_uri?: string;
  extraParams?: Record<string, string>;
};

export const backendAuth = {
  auth: {
    signInWithOAuth: async (provider: "google" | "apple", opts?: SignInOptions) => {
      const redirectTo = opts?.redirect_uri || window.location.origin + "/main";

      // 1. Try Supabase native OAuth (enable Google in Supabase Dashboard)
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo },
      });

      if (error && cloudAuth) {
        // Fallback to Lovable cloud auth if Supabase OAuth fails
        const result = await cloudAuth.signInWithOAuth(provider, {
            redirect_uri: redirectTo,
            extraParams: opts?.extraParams ?? {},
          });
          if (result.redirected) return result;
          if (result.error) return result;
          try {
            await supabase.auth.setSession(result.tokens);
          } catch (e) {
            return { error: e instanceof Error ? e : new Error(String(e)) };
          }
        return result;
      }
      if (error) return { error };

      if (data?.url) {
        window.location.href = data.url;
        return { redirected: true };
      }
      return { error: new Error("No redirect URL") };
    },
  },
};
