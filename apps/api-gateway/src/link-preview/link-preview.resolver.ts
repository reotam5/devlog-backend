import { Args, Query, Resolver } from '@nestjs/graphql';
import { LinkPreview } from './dto/link-preview.dto';
import { LinkPreviewService } from './link-preview.service';

@Resolver(() => LinkPreview)
export class LinkPreviewResolver {
    constructor(private readonly linkPreviewService: LinkPreviewService) { }

    @Query(() => LinkPreview)
    async linkPreview(@Args('url') url: string): Promise<LinkPreview> {
        return this.linkPreviewService.getLinkPreview(url);
    }
}
