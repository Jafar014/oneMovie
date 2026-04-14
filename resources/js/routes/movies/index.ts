import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
 * @see routes/web.php:10
 * @route '/movies/trending'
 */
export const trending = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trending.url(options),
    method: 'get',
})

trending.definition = {
    methods: ["get","head"],
    url: '/movies/trending',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:10
 * @route '/movies/trending'
 */
trending.url = (options?: RouteQueryOptions) => {
    return trending.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:10
 * @route '/movies/trending'
 */
trending.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trending.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:10
 * @route '/movies/trending'
 */
trending.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trending.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:10
 * @route '/movies/trending'
 */
    const trendingForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trending.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:10
 * @route '/movies/trending'
 */
        trendingForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trending.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:10
 * @route '/movies/trending'
 */
        trendingForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trending.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    trending.form = trendingForm
/**
 * @see routes/web.php:17
 * @route '/movies/top-rated'
 */
export const topRated = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: topRated.url(options),
    method: 'get',
})

topRated.definition = {
    methods: ["get","head"],
    url: '/movies/top-rated',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:17
 * @route '/movies/top-rated'
 */
topRated.url = (options?: RouteQueryOptions) => {
    return topRated.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:17
 * @route '/movies/top-rated'
 */
topRated.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: topRated.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:17
 * @route '/movies/top-rated'
 */
topRated.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: topRated.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:17
 * @route '/movies/top-rated'
 */
    const topRatedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: topRated.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:17
 * @route '/movies/top-rated'
 */
        topRatedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: topRated.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:17
 * @route '/movies/top-rated'
 */
        topRatedForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: topRated.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    topRated.form = topRatedForm
/**
 * @see routes/web.php:24
 * @route '/movies/popular'
 */
export const popular = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: popular.url(options),
    method: 'get',
})

popular.definition = {
    methods: ["get","head"],
    url: '/movies/popular',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:24
 * @route '/movies/popular'
 */
popular.url = (options?: RouteQueryOptions) => {
    return popular.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:24
 * @route '/movies/popular'
 */
popular.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: popular.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:24
 * @route '/movies/popular'
 */
popular.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: popular.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:24
 * @route '/movies/popular'
 */
    const popularForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: popular.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:24
 * @route '/movies/popular'
 */
        popularForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: popular.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:24
 * @route '/movies/popular'
 */
        popularForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: popular.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    popular.form = popularForm
const movies = {
    trending: Object.assign(trending, trending),
topRated: Object.assign(topRated, topRated),
popular: Object.assign(popular, popular),
}

export default movies