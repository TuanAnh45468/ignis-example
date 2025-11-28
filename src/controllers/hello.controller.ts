import { BaseController, controller, IControllerOptions, ValueOrPromise } from '@vez/ignis';

@controller({ path: '/hello' })
export class HelloController extends BaseController {
    constructor(opts: IControllerOptions) {
        super({ ...opts, scope: HelloController.name, path: '/hello' });
    }

    override binding(): ValueOrPromise<void> {
        this.defineRoute({
            configs: { path: '/', method: 'get' },
            handler: (c) => c.json({ message: 'Hello, World!' }),
        });
    }
}