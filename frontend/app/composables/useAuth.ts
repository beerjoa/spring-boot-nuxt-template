export const useAuth = () => {
  const token = useCookie<string | null>("auth_token", {
    maxAge: 60 * 60 * 24, // 1 day
    sameSite: "strict",
  });

  const user = useState<{ username: string } | null>("user", () => null);

  const isAuthenticated = computed(() => !!token.value);

  const login = async (credentials: { username: string; password: any }) => {
    try {
      const { data, error } = await useBackendFetch<{
        token: string;
        username: string;
      }>("/auth/login", {
        method: "POST",
        body: credentials,
      });

      if (error.value) throw error.value;
      if (data.value && data.value.success) {
        token.value = data.value.data.token;
        user.value = { username: data.value.data.username };
        return true;
      }
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
  };

  const logout = () => {
    token.value = null;
    user.value = null;
    navigateTo("/login");
  };

  return {
    token,
    user,
    isAuthenticated,
    login,
    logout,
  };
};
