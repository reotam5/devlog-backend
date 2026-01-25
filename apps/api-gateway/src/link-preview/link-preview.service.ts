import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { LinkPreview } from './dto/link-preview.dto';

@Injectable()
export class LinkPreviewService {
    async getLinkPreview(url: string): Promise<LinkPreview> {
        try {
            const { data } = await axios.get(url, {
                headers: {
                    'User-Agent':
                        'Mozilla/5.0 (compatible; DevLogbot/1.0; +http://devlog.com)',
                },
            });
            const $ = cheerio.load(data);

            const title =
                $('meta[property="og:title"]').attr('content') ||
                $('title').text() ||
                '';
            const description =
                $('meta[property="og:description"]').attr('content') ||
                $('meta[name="description"]').attr('content') ||
                '';
            const image =
                $('meta[property="og:image"]').attr('content') ||
                $('link[rel="image_src"]').attr('href') ||
                '';
            const siteName =
                $('meta[property="og:site_name"]').attr('content') || '';

            return {
                url,
                title,
                description,
                image,
                siteName,
            };
        } catch (error) {
            console.error(`Failed to fetch link preview for ${url}`, error);
            return { url };
        }
    }
}
