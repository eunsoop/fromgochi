export const load = () => {
    return JSON.parse(localStorage.getItem('appData')) || {};
}

const save = (data) => {
    data['timestamp'] = Date.now();
    localStorage.setItem('appData', JSON.stringify(data));
}

let data = load();

export const getData = (key) => {
    return data[key];
}

export const setData = (key, value) => {
    data[key] = value;
    save(data);
}

export const clearData = () => {
    data = {};
    save(data);
}

export const subscribeToDataChanges = (callback) => {
    window.addEventListener('storage', (event) => {
        if (event.key === 'appData') {
            data = load();
            callback(data);
        }
    });
}

export const saveCurrent = () => {
    save(data);
}

export default {
    load,
    getData,
    setData,
    clearData,
    subscribeToDataChanges,
    saveCurrent
};