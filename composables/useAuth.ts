export const useAuth = () => {
  const user = useState<{ name: string; role: string } | null>(
    "user",
    () => null
  );
  type LoginResponse =
    | { success: true; user: { name: string; role: string } }
    | { success: false; message: string };

  const login = async (username: string, password: string) => {
    const res = await $fetch<LoginResponse>("/api/login", {
      method: "POST",
      body: { username, password },
    });

    if (res.success) {
      user.value = res.user;
    } else {
      user.value = null;
    }
  };

  const logout = () => {
    user.value = null;
  };

  return { user, login, logout };
};
