import { BaseApplication, IApplicationConfigs, IApplicationInfo, ValueOrPromise } from '@vez/ignis';
import { HelloController } from './controllers/hello.controller';
import packageJson from '../package.json';

export const appConfigs: IApplicationConfigs = {
    host: process.env.HOST ?? '0.0.0.0',
    port: +(process.env.PORT ?? 3000),
    path: { base: '/api', isStrict: true },
};

export class Application extends BaseApplication {
    override getAppInfo(): ValueOrPromise<IApplicationInfo> {
        return packageJson;
    }

    staticConfigure(): void {}

    preConfigure(): ValueOrPromise<void> {
        this.controller(HelloController);
    }

    postConfigure(): ValueOrPromise<void> {
        this.logger.info('[postConfigure] Application configured');
    }
    setupMiddlewares(): ValueOrPromise<void> {}
}