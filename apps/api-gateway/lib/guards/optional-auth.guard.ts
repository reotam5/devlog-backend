import { ExecutionContext, Injectable } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
    return ctx.getContext().req;
  }

  handleRequest<TUser = any>(_err: any, user: any): TUser {
    // Don't throw an error if authentication fails
    // Just return null/undefined for the user
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return user || null;
  }
}
