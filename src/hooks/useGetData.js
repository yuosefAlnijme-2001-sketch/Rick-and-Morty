import baseUrl from "../api/baseUrl";

const useGetData = async (url, parmas) => {
  const res = await baseUrl.get(url, parmas);
  return res;
};

const useGetDataToken = async (url, parmas) => {
  const config = {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  };
  const res = await baseUrl.get(url, config);
  return res.data;
};

export { useGetData, useGetDataToken };
