function isLocalStorageSupported() {
    try {
        const testKey = '__localStorageTest__';
        const storage = window.localStorage;
        storage.setItem(testKey, testKey);
        storage.removeItem(testKey);
        return true;
    }
    catch {
        return false;
    }
}
function createKey(key, namespace) {
    return namespace ? `${namespace}:${key}` : key;
}
export function setLocalStorageItem(key, value, namespace) {
    if (!isLocalStorageSupported()) {
        return false;
    }
    try {
        const storageKey = createKey(key, namespace);
        localStorage.setItem(storageKey, JSON.stringify(value));
        return true;
    }
    catch (error) {
        console.error('setLocalStorageItem failed', error);
        return false;
    }
}
export function getLocalStorageItem(key, namespace) {
    if (!isLocalStorageSupported()) {
        return null;
    }
    try {
        const storageKey = createKey(key, namespace);
        const serializedValue = localStorage.getItem(storageKey);
        return serializedValue === null ? null : JSON.parse(serializedValue);
    }
    catch (error) {
        console.error('getLocalStorageItem failed', error);
        return null;
    }
}
export function removeLocalStorageItem(key, namespace) {
    if (!isLocalStorageSupported()) {
        return false;
    }
    try {
        localStorage.removeItem(createKey(key, namespace));
        return true;
    }
    catch (error) {
        console.error('removeLocalStorageItem failed', error);
        return false;
    }
}
export function clearLocalStorage() {
    if (!isLocalStorageSupported()) {
        return false;
    }
    try {
        localStorage.clear();
        return true;
    }
    catch (error) {
        console.error('clearLocalStorage failed', error);
        return false;
    }
}
export function setLocalStorageItems(items, namespace) {
    if (!isLocalStorageSupported()) {
        return false;
    }
    try {
        Object.keys(items).forEach((key) => {
            localStorage.setItem(createKey(key, namespace), JSON.stringify(items[key]));
        });
        return true;
    }
    catch (error) {
        console.error('setLocalStorageItems failed', error);
        return false;
    }
}
export function getAllLocalStorageItems(namespace) {
    if (!isLocalStorageSupported()) {
        return {};
    }
    try {
        const items = {};
        const prefix = namespace ? `${namespace}:` : '';
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key !== null && key.indexOf(prefix) === 0) {
                const value = localStorage.getItem(key);
                const originalKey = namespace ? key.substring(prefix.length) : key;
                try {
                    items[originalKey] = JSON.parse(value || 'null');
                }
                catch {
                    items[originalKey] = value;
                }
            }
        }
        return items;
    }
    catch (error) {
        console.error('getAllLocalStorageItems failed', error);
        return {};
    }
}
export function clearLocalStorageByNamespace(namespace) {
    if (!isLocalStorageSupported()) {
        return false;
    }
    try {
        const storage = window.localStorage;
        const prefix = namespace ? `${namespace}:` : '';
        const keysToRemove = [];
        for (let i = 0; i < storage.length; i++) {
            const key = storage.key(i);
            if (key !== null) {
                if (namespace === '') {
                    if (key.indexOf(':') === -1) {
                        keysToRemove.push(key);
                    }
                }
                else if (key.startsWith(prefix)) {
                    keysToRemove.push(key);
                }
            }
        }
        keysToRemove.forEach((key) => storage.removeItem(key));
        return true;
    }
    catch (error) {
        console.error('clearLocalStorageByNamespace failed', error);
        return false;
    }
}
