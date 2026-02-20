export default function convertStyleStringToObject(styleString) {
    return styleString
        .split(';')
        .filter(Boolean)
        .reduce((acc, style) => {
            const [key, value] = style.split(':');
            if (!key || !value) return acc;

            const camelKey = key
                .trim()
                .replace(/-([a-z])/g, (_, char) => char.toUpperCase());

            acc[camelKey] = value.trim().replace('-', '');
            return acc;
        }, {});
}
