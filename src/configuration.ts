import { IRules } from './transformer';


export interface IAppConfiguration {
    name: string,
    feeds: IFeedConfiguration[],
    rules?: IRules
}

export interface IFeedConfiguration {
    url: string,
    name?: string,
    rules?: IRules
}


export const CONFIG: IAppConfiguration = {
    name: 'tuna',
    rules: { // These rules are applied to all items
        maxAgeInHours: 168,
        maxNumberOfItems: 30,
        removeItemsWithTitleIncluding: ['Football']
    },
    feeds: [
        // Technology
        {
            name: 'Ars Technica',
            url: 'https://feeds.arstechnica.com/arstechnica/technology-lab',
            rules: { // These rules are applied only to items from this feed
                maxNumberOfItems: 2
            }
        },
        {
            name: 'New Atlas',
            url: 'https://newatlas.com/index.rss',
            rules: {
                maxNumberOfItems: 3
            }
        },
        {
            name: 'Hackaday',
            url: 'https://hackaday.com/blog/feed/',
            rules: {
                maxNumberOfItems: 2
            }
        },

        // AI
        {
            name: 'IEEE Spectrum',
            url: 'https://spectrum.ieee.org/feeds/topic/artificial-intelligence.rss',
            rules: {
                maxNumberOfItems: 2
            }
        },

        // Science and space
        {
            name: 'Nautilus',
            url: 'https://nautil.us/feed/',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'Science News',
            url: 'https://www.sciencenews.org/feed',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'Universe Today',
            url: 'https://www.universetoday.com/feed/',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'NASA Earth Observatory',
            url: 'https://earthobservatory.nasa.gov/feeds/image-of-the-day.rss',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'NASA Image of the Day',
            url: 'https://www.nasa.gov/feeds/iotd-feed/',
            rules: {
                maxNumberOfItems: 1
            }
        },

        // Art, design and photography
        {
            name: 'Colossal',
            url: 'https://www.thisiscolossal.com/feed/',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'Dezeen',
            url: 'https://www.dezeen.com/feed/',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'DPReview',
            url: 'https://www.dpreview.com/feed/',
            rules: {
                maxNumberOfItems: 2
            }
        },

        // Pop culture
        {
            name: 'The Verge',
            url: 'https://www.theverge.com/rss/entertainment/index.xml',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'Den of Geek',
            url: 'https://www.denofgeek.com/feed/',
            rules: {
                maxNumberOfItems: 2
            }
        },
        {
            name: 'Letterboxd Journal',
            url: 'https://letterboxd.com/journal/rss/',
            rules: {
                maxNumberOfItems: 2
            }
        },

        // General news
        {
            name: 'Smithsonian Magazine',
            url: 'https://www.smithsonianmag.com/rss/latest_articles/',
            rules: {
                maxNumberOfItems: 2
            }
        }
    ]
};
