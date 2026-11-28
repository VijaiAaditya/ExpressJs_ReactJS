import React from 'react';
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
export default class Me extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    const data = [{
      "name": "test1"
    }, {
      "name": "test2"
    }];
    const listItems = data.map(d => /*#__PURE__*/_jsxDEV("li", {
      children: d.name
    }, d.name, false));
    return listItems;
  }
}