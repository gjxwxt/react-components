function decode(value) {
    return value.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent);
}
export function getCookie(key) {
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    const jar = {};
    cookies.some((item) => {
        const parts = item.split('=');
        const name = decode(parts[0]);
        const cookie = decode(parts.slice(1).join('='));
        jar[name] = cookie;
        return key === name;
    });
    return key ? jar[key] || '' : jar;
}
export function setCookie(key, value, attributes) {
    if (value === undefined) {
        return '';
    }
    const attrs = Object.assign({ path: '/' }, attributes);
    if (typeof attrs.maxAge === 'number') {
        attrs['max-age'] = String(attrs.maxAge);
        delete attrs.maxAge;
    }
    if (attrs.expires instanceof Date) {
        attrs.expires = attrs.expires.toUTCString();
    }
    const encodedValue = encodeURIComponent(value);
    const encodedKey = encodeURIComponent(key);
    const stringifiedAttributes = Object.entries(attrs).reduce((result, [attrName, attrValue]) => {
        if (attrValue === undefined || attrValue === false) {
            return result;
        }
        let output = `${result}; ${attrName}`;
        if (attrValue === true) {
            return output;
        }
        output += `=${String(attrValue).split(';')[0]}`;
        return output;
    }, '');
    return (document.cookie = `${encodedKey}=${encodedValue}${stringifiedAttributes}`);
}
export function removeCookie(key) {
    setCookie(key, '', { maxAge: -1 });
}
