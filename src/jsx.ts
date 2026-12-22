import type { MaybeSignal } from "signaloits";

export const VELEMENT = Symbol("velement");
export const VCOMPONENT = Symbol("vcomponent");

export type CSSProperties = {
  [
    K in keyof CSSStyleDeclaration as K extends string
      ? CSSStyleDeclaration[K] extends string
        ? Exclude<K, "cssText">
        : never
      : never
  ]?: string | number | undefined;
} & {
  [key: `--${string}`]: string | number | undefined;
};

export type StyleValue = string | CSSProperties | undefined;

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    type VElement<T extends keyof IntrinsicElements = keyof IntrinsicElements> =
      {
        [VELEMENT]: true;
        tag: T;
        attributes: Record<string, unknown>;
        children?: ReactiveElement;
      };

    type VComponent<
      P extends Record<string, unknown> = Record<string, unknown>,
    > = {
      [VCOMPONENT]: true;
      component: (props: P) => ReactiveElement;
      props: P;
    };

    type VNode = VElement | VComponent;

    type Element =
      | Node
      | string
      | number
      | boolean
      | null
      | undefined
      | readonly ReactiveElement[]
      | VNode;

    type ReactiveElement = MaybeSignal<Element>;

    type Reactive<T> = {
      [K in keyof T]?: MaybeSignal<T[K] | undefined>;
    };

    type EventHandlers<T> = {
      [K in keyof HTMLElementEventMap as `on${Capitalize<K>}`]?: (
        event: HTMLElementEventMap[K] & { currentTarget: T },
      ) => void;
    };

    type BaseAttributes<T> = {
      class?: MaybeSignal<string | undefined>;
      style?: MaybeSignal<StyleValue | StyleValue[] | undefined>;
      ref?: (_: T) => void;
      children?: ReactiveElement;
      [key: `aria-${string}`]: MaybeSignal<
        string | number | boolean | undefined
      >;
      [key: `data-${string}`]: MaybeSignal<
        string | number | boolean | undefined
      >;
    };

    type ElementProps<T> = Omit<
      T,
      "className" | "classList" | "children" | "style"
    >;

    type HTMLAttributes<T> = Reactive<ElementProps<T>> &
      BaseAttributes<T> &
      EventHandlers<T>;

    type SVGAttributeValue = string | number | boolean | undefined;

    type SVGAttributes<T> = Reactive<{
      [K in keyof ElementProps<T>]: ElementProps<T>[K] extends SVGAttributeValue
        ? ElementProps<T>[K]
        : SVGAttributeValue;
    }> &
      BaseAttributes<T> &
      EventHandlers<T> & {
        [attribute: string]: unknown;
      };

    type IntrinsicElements = {
      [K in keyof HTMLElementTagNameMap]: HTMLAttributes<
        HTMLElementTagNameMap[K]
      >;
    } & {
      [
        K in Exclude<keyof SVGElementTagNameMap, keyof HTMLElementTagNameMap>
      ]: SVGAttributes<SVGElementTagNameMap[K]>;
    } & {
      [tag: `${string}-${string}`]: HTMLAttributes<HTMLElement> &
        Record<string, unknown>;
    };
  }
}
