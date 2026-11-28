import debug from 'debug';
import express from 'express';

import getPageData from './lib/getPageData.js';
const log = debug('express-app1');
const app = express();

app.get('/', function (req, res) {
    const PropsData = { RouteName: 'Profile' };
    const resData = getPageData(PropsData);
    res.send(resData);
});

app.set('port', process.env.PORT || 3000);

const server = app.listen(app.get('port'), function () {
    log('Express server listening on port ' + server.address().port);
});
