const toString = Object.prototype.toString;
export function is(val, type) {
    return toString.call(val) === `[object ${type}]`;
}
export function isFunction(val) {
    return is(val, 'Function');
}
export const isUndefined = (val) => typeof val === 'undefined';
export const isObject = (val) => val !== null && is(val, 'Object');
export function isDate(val) {
    return is(val, 'Date');
}
export function isNumber(val) {
    return is(val, 'Number');
}
export function isAsyncFunction(val) {
    return is(val, 'AsyncFunction');
}
export function isPromise(val) {
    return is(val, 'Promise') && isObject(val) && isFunction(val.then) && isFunction(val.catch);
}
export function isString(val) {
    return is(val, 'String');
}
export function isBoolean(val) {
    return is(val, 'Boolean');
}
export function isArray(val) {
    return !!val && Array.isArray(val);
}
export const isClient = () => typeof window !== 'undefined';
export const isWindow = (val) => typeof window !== 'undefined' && is(val, 'Window');
export const isElement = (val) => isObject(val) && !!val.tagName;
export function isNull(val) {
    return val === null;
}
export function isNullAndUnDefined(val) {
    return isUndefined(val) && isNull(val);
}
export function isNullOrUnDefined(val) {
    return isUndefined(val) || isNull(val);
}
