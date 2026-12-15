// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    css: ['~/style/variables.less'],
    devtools: {enabled: true},

    devServer: {
        host: 'localhost', // Listen on localhost
        port: 3000
    },

    app: {
        head: {
            link: [
                {
                    rel: 'preconnect',
                    href: 'https://fonts.googleapis.com'
                },
                {
                    rel: 'preconnect',
                    href: 'https://fonts.gstatic.com',
                    crossorigin: ''
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&display=swap'
                }
            ]
        }
    },

    runtimeConfig: {
        // API secrets loaded from environment variables (.env file)
        apiSecretReadOnly: '', // NUXT_API_SECRET_READ_ONLY
        apiSecretFanart: '', // NUXT_API_SECRET_FANART
        public: {
            apiBaseV3: 'https://api.themoviedb.org/3',
            apiBase: 'https://api.themoviedb.org/4',
            apiBaseFanart: 'https://webservice.fanart.tv/v3.2/tv',
            showIds: {
                watchlist: 8565917,
                completed: 8296909,
                dropped: 8296910,
                inProgress: 8567808
            }
        }

    },

    compatibilityDate: '2025-03-07'
})