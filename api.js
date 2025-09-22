import axios from "axios";

const API_HOST = "http://109.73.206.144:6969";
const API_KEY = "E6kUTYrYwZq2tN4QEtyzsbEBk3ie";

const api = axios.create({
  baseURL: API_HOST,
  headers: {
    Authorization: API_KEY
  }
});

export default {
  getSales(params) {
    return api.get("/sales", { params });
  },
  getStocks(params) {
    return api.get("/stocks", { params });
  }
};
