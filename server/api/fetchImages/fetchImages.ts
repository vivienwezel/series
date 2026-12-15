export default defineEventHandler((event) => {
    const query = getQuery(event)
    const seriesId = query.seriesId

    if (!seriesId === undefined) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Series ID is required'
        })
    }

    const config = useRuntimeConfig(event)
    const url = `${config.public.apiBaseFanart}/${seriesId}?api_key=${config.apiSecretFanart}&source=tmdb`;
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${config.apiSecretFanart}`
        }
    };

    return fetch(url, options)
        .then(res => res.json())
        .catch(err => console.error('error:' + err));
})