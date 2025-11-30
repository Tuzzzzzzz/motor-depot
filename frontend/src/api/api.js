import axios from "axios";
import { API_BASE_URL } from "./endpoints";

const api = axios.create({
    baseURL: API_BASE_URL,
});

export default api;

api.interceptors.response.use(
    (response) => {
        // console.log(response);
        return Promise.resolve(response);
    },
    (error) => {
        console.log(error);
        return Promise.reject(error);
    }
);

export const fetchAll = async (endpoint, page, size) => {
    const response = await api.get(endpoint, {
        params: { page, size }
    });
    return response.data;
};

export const fetchById = async (endpoint, id) => {
    const response = await api.get(`${endpoint}/${id}`);
    return response.data;
};

export const createEntity = async (endpoint, data) => {
    const response = await api.post(endpoint, data);
    return response.data;
};

export const updateEntity = async (endpoint, id, data) => {
    const response = await api.put(`${endpoint}/${id}`, data);
    return response.data;
};

export const deleteEntity = async (endpoint, id) => {
    await api.delete(`${endpoint}/${id}`);
};

export async function exportToFile(endpoint) {    
    try {
        const response = await fetch(API_BASE_URL + endpoint);
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const contentDisposition = response.headers.get('content-disposition');
        const filenameMatch = contentDisposition.match(/filename=['"]?([^'"]+)['"]?/);
        const filename = filenameMatch[1];

        const blob = await response.blob();
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(link.href);
        return true;
    } catch (error) {
        console.error('Ошибка при скачивании файла:', error);
        return false;
    }
};

export async function findCarsByDriverId(id) {
    const response = await api.get(`/api/drivers/${id}/cars`);
    return response.data;
}

export async function detachCarFromDriver(driverId, carId) {
    await api.delete(`api/drivers/${driverId}/cars/${carId}`);
}

export async function attachCarToDriver(driverId, carId) {
    await api.post(`api/drivers/${driverId}/cars/${carId}`)
}

export async function findTechnicalServicesByCarId(carId, page, size) {
    const response = await api.get(`api/cars/${carId}/technical-services`, {
        params: { page, size }
    });
    return response.data;
}

export async function findOrdersByCarId(carId, page, size) {
    const response = await api.get(`api/cars/${carId}/orders`, {
        params: { page, size }
    });
    return response.data;
}

export async function findOrdersByDriverId(driverId, page, size) {
    const response = await api.get(`api/drivers/${driverId}/orders`, {
        params: { page, size }
    });
    return response.data;
}

export async function findOrdersByConsumerId(consumerId, page, size) {
    const response = await api.get(`api/consumers/${consumerId}/orders`, {
        params: { page, size }
    });
    return response.data;
}

export async function findTechnicalServicesByMechanicId(mechanicId, page, size) {
    const response = await api.get(`api/mechanics/${mechanicId}/technical-services`, {
        params: { page, size }
    });
    return response.data;
}

export async function findCarDriverPairsByCargoParameters(
    { width, height, length, weight, departureTime, arrivalTime },
    page, size
) {
    const response = await api.post(
        `api/car-driver-pairs/search`,
        { width, height, length, weight, departureTime, arrivalTime },
        { params: { page, size } }
    );
    return response.data;
}