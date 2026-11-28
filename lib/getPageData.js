import React from 'react';
import ReactDOMServer from 'react-dom/server';
import Profile from './Profile.js';
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
const pageComponents = {
  Profile
};
export default function getPageData(props) {
  const PageComponent = pageComponents[props.RouteName];
  if (!PageComponent) {
    throw new TypeError(`Unknown route: ${props.RouteName}`);
  }
  return ReactDOMServer.renderToString(/*#__PURE__*/_jsxDEV(PageComponent, {}, void 0, false));
}