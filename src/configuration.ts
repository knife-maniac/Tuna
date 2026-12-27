import { readFile } from 'node:fs/promises';

import { load } from 'js-yaml';

import { IRules } from './transformer';


export interface IAppConfiguration {
    feeds: IFeedConfiguration[],
    globalRules?: IRules
}

export interface IFeedConfiguration {
    url: string,
    name?: string,
    rules?: IRules
}

let result: IAppConfiguration;

try {
    const configAsYAML = await readFile(
        new URL('../config.yaml', import.meta.url),
        'utf8'
    );

    result = load(configAsYAML) as IAppConfiguration;
} catch (error) {
    console.error('Failed to load configuration.yaml:', error);
    throw error;
}

export const CONFIG: IAppConfiguration = result;
