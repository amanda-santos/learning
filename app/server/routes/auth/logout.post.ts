// Clear the session and return to home.
export default defineEventHandler(async (event) => {
  await clearUserSession(event);
  return sendRedirect(event, "/");
});
