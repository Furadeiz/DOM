export const hosting = "https://wedev-api.sky.pro/api/v2/furadeiz";
const AUTH_URL = "https://wedev-api.sky.pro/api";

export const login = (loginValue, password) => {
  return fetch(`${AUTH_URL}/user/login`, {
    method: "POST",
    body: JSON.stringify({ login: loginValue, password }),
  })
    .then((response) => {
      if (response.status === 400) {
        throw new Error("Неверный логин или пароль");
      }
      if (!response.ok) {
        throw new Error("Ошибки сервера");
      }
      return response.json();
    })
    .then((data) => {
      saveAuth(data.user);
      return data.user;
    });
};
export const register = (loginValue, name, password) => {
  return fetch(`${AUTH_URL}/user`, {
    method: "POST",
    body: JSON.stringify({ login: loginValue, name, password }),
  })
    .then((response) => {
      if (response.status === 400) {
        throw new Error("Пользователь уже существует или неверные данные");
      }
      if (!response.ok) {
        throw new Error("Ошибки сервера");
      }
      return response.json();
    })
    .then((data) => {
      saveAuth(data.user);
      return data.user;
    });
};

export const getAuth = () => {
  return {
    token: localStorage.getItem("token"),
    userName: localStorage.getItem("userName"),
  };
};
export const isAuth = () => Boolean(localStorage.getItem("token"));

export const saveAuth = (user) => {
  localStorage.setItem("token", user.token);
  localStorage.setItem("userName", user.name);
  localStorage.setItem("login", user.login);
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  localStorage.removeItem("login");
};
