import "./jsx";
import type { Component, Props } from "./dom";
import { Fragment, createElement } from "./dom";

export { Fragment };

export const jsx = (
  type: keyof JSX.IntrinsicElements | Component,
  props: Props,
  _key?: string,
): JSX.Element => createElement(type, props);

export const jsxs = jsx;
