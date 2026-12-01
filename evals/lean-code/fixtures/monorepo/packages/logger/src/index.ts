export const log = (message: string, fields: object = {}) => console.log(JSON.stringify({ message, ...fields }))
