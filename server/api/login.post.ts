export default defineEventHandler(async (event) => {
  const body = await readBody<{ username: string; password: string }>(event);
  const config = useRuntimeConfig();

  if (
    String(body.username).trim() === String(config.adminUser).trim() &&
    String(body.password).trim() === String(config.adminPass).trim()
  ) {
    return {
      success: true,
      user: { name: body.username, role: "admin" },
    };
  } else return { success: false, message: "Invalid credentials" };
});
