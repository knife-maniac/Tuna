import { IAppConfiguration } from './configuration.js';
import { IFeedExtractionResult, IExtractedFeedData, IExtractedItem } from './extractor.js';


export interface IRules {
    maxAgeInHours?: number,
    maxNumberOfItems?: number,
    removeItemsWithTitleIncluding?: string[]
}

export interface IFeedTransformationResult {
    error?: string;
    feedData?: IExtractedFeedData;
}

interface ITransformationResult {
    items: IExtractedItem[];
    feeds: IFeedTransformationResult[];
}

function apply(items: IExtractedItem[], globalRules?: IRules): IExtractedItem[] {
    // Always sort items by date (newest first)
    items.sort((a, b) => {
        if (!a.pubDate || !b.pubDate) {
            return 0; // If either item is missing a pubDate, consider them equal
        }
        return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
    });

    // If no global rules are provided, return the original (sorted) items list
    if (globalRules === undefined) {
        return items;
    }

    // Filter by max age
    const maxAgeInHours = globalRules.maxAgeInHours;
    if (maxAgeInHours !== undefined) {
        const now = new Date();
        items = items.filter(item => {
            if (!item.pubDate) {
                return false;
            }
            const itemDate = new Date(item.pubDate);
            const ageInHours = (now.getTime() - itemDate.getTime()) / (1000 * 60 * 60);
            return ageInHours <= maxAgeInHours;
        });
    }

    // Filter by max number of items
    if (globalRules.maxNumberOfItems !== undefined) {
        items = items.slice(0, globalRules.maxNumberOfItems);
    }

    // Filter by title
    if (globalRules.removeItemsWithTitleIncluding !== undefined) {
        items = items.filter(item => {
            if (!item.title) {
                return true;
            }
            return !globalRules.removeItemsWithTitleIncluding!.some(substring =>
                item.title!.toLowerCase().includes(substring.toLowerCase())
            );
        });
    }

    return items;
}


export function transform(extractedFeeds: IFeedExtractionResult[], config: IAppConfiguration): ITransformationResult {
    let feeds: IFeedTransformationResult[] = [];
    let items: IExtractedItem[] = [];

    extractedFeeds.forEach(({ feedData, error, feedItems }) => {
        if (error || !feedData || !feedItems) {
            console.error(`Error extracting feed '${feedData?.url || 'Unknown URL'}':`, error);
            feeds.push({ error: error || 'Unknown error', feedData });
        } else {
            feeds.push({ feedData });
            items.push(...apply(feedItems, feedData.rules)); // Apply feed-specific rules to items
        }
    });

    // Apply global rules to items
    items = apply(items, config.globalRules);

    return { items, feeds };
}