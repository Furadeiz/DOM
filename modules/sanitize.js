export const sanitizeHTML = (str) => {
    if (typeof str !== 'string') return ''
    return str.replace(/[&<>"']/g, (char) => {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
        }
        return map[char]
    })
}
