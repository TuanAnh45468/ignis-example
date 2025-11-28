import { Application, appConfigs } from './application';

const app = new Application({
    scope: 'MyApp',
    config: appConfigs,
});

app.start().catch(error => {
    console.error('Failed to start application:', error);
    process.exit(1);
});

export default app;