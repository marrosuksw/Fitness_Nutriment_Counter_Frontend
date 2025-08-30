import axios from 'axios';

const username = "marc";
const password = "kacp";
const baseUrl = "http://localhost:8080/api";

export default axios.create({
    baseURL: baseUrl,
    withCredentials: true,
    headers: {
        "Content-Type" : "application/json",
        'Access-Control-Allow-Methods': 'DELETE, POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Credentials': 'true',
        Authorization : "Basic " + btoa(username + ":" + password)
    }
});
