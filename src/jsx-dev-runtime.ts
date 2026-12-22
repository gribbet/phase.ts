import "./jsx";
import type { Component, Props } from "./dom";
import { createElement, Fragment } from "./dom";

export { Fragment };

export const jsxDEV = (
  type: keyof JSX.IntrinsicElements | Component,
  props: Props,
  _key?: string,
  _isStaticChildren?: boolean,
  _source?: unknown,
  _self?: unknown,
): JSX.Element => createElement(type, props);
