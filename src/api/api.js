import axios from "axios";

const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

const ONLINE_API = "https://ghorza-shop.free.je/ghorza-api";

const PROXY = "https://corsproxy.io/?url=";

const API = axios.create({
  baseURL: isLocal
    ? "http://localhost/ghorza-api"
    : PROXY + encodeURIComponent(ONLINE_API),
});

export default API;
