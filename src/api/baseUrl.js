import axios from "axios";

const baseUrl = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
});

export default baseUrl;
