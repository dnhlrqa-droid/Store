

export const saveStorageData = <T,>(key: string, data: T) => {
    try {
        const jsonData = JSON.stringify(data);
        localStorage.setItem(key, jsonData);
    } catch (error) {
        console.error("Error saving data to localStorage", error);
    }   
};

export const getStorageData = (key: string) => {
    try {
        const jsonData = localStorage.getItem(key);
        return jsonData ? JSON.parse(jsonData) : [];
    } catch (error) {
        console.error("Error retrieving data from localStorage", error);
        return [];
    }
};

export const saveStorageToken = <T,>(key: string, data: T) => {
    try {
        const jsonData = JSON.stringify(data);
        localStorage.setItem(key, jsonData);
    } catch (error) {
        console.error("Error saving data to localStorage", error);
    }   
};

export const getStorageToken = (key: string) => {
    try {
        const jsonData = localStorage.getItem(key);
        if (!jsonData || jsonData === "undefined" || jsonData === "null") {
            return null;
        }
        return JSON.parse(jsonData);
    } catch (error) {
        console.error("Error retrieving data from localStorage", error);
        return null;
    }
};


