import axios from 'axios'
    const http = axios.create({
    baseURL: 'http://39.105.189.160:8080/',
    timeout: 60000,
    headers: {
    'Content-Type': 'application/json; charset=utf-8'
    }
    })
    http.interceptors.request.use(
    config => {
    return config
    },
    error => {
    console.log(error)
    return Promise.reject(error)
    }
    )
    http.interceptors.response.use(
    response => {
    return response.data
    },
    error => {
    return Promise.reject(error)
    }
    )
export default http