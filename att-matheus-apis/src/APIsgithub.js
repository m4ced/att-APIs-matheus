import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.github.com',
});

export const buscarUsuario = async (username) => {
  const response = await api.get(`/users/${username}`);

  return response.data;
};

export const buscarRepositorios = async (username) => {
  const response = await api.get(`/users/${username}/repos`, {
    params: {
      sort: 'updated',
      direction: 'desc',
      per_page: 100,
    },
  });

  return response.data;
};
