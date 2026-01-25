import { Module } from '@nestjs/common';
import { LinkPreviewService } from './link-preview.service';
import { LinkPreviewResolver } from './link-preview.resolver';

@Module({
    providers: [LinkPreviewService, LinkPreviewResolver],
})
export class LinkPreviewModule { }
