import React from 'react';
import ReactDOMServer from 'react-dom/server';
import Profile from './Profile.js';

const pageComponents = {
    Profile
};

export default function getPageData(props) {
    const PageComponent = pageComponents[props.RouteName];

    if (!PageComponent) {
        throw new TypeError(`Unknown route: ${props.RouteName}`);
    }

    return ReactDOMServer.renderToString(<PageComponent />);
}