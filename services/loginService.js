import { loginAdaptor } from "../adapter/auth.adaptor.js";

export const loginService = async (email, password) => {
  //! <<<< do some authentication >>>>>>>>>>>
  const response = await loginAdaptor.Authenticate({ email, password });
  if (!response) return { success: false };
  await loginAdaptor.createSession(response);
  return { success: true, data: response };
};
