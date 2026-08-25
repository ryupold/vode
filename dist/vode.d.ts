export declare const $KEYS: unique symbol;

/** can be used to access the ElementNode of an AttachedVode */
export declare const $NODE: unique symbol;

/** can be used to access the stats on the state object */
export declare const $STATS: unique symbol;

declare const $UNMOUNT_COUNT: unique symbol;

/** can be used to access the internal vode meta data of a ContainerNode */
export declare const $VODE: unique symbol;

export declare const A: Tag;

export declare const ABBR: Tag;

export declare const ADDRESS: Tag;

export declare const ANIMATE: Tag;

export declare const ANIMATEMOTION: Tag;

export declare const ANIMATETRANSFORM: Tag;

export declare const ANNOTATION: Tag;

export declare const ANNOTATION_XML: Tag;

/** create a vode app inside a container element
 * @param container will use this container as root and places the result of the dom function and further renderings in it
 * @param state the state object that is used as singleton state bound to the vode app and is updated with `patch()`.
 * its type is inferred, so the `dom` function and the returned `patch` are typed without annotations.
 * @param dom function is called every render and returns the vode-dom that is updated incrementally to the DOM based on the state.
 * @param initialPatches variadic list of patches that are applied after the first render
 * @returns a patch function that can be used to update the state
 */
export declare function app<S extends object = PatchableState>(container: DomElement, state: S, dom: (s: AsPatchable<S>) => Vode<AsPatchable<S>>, ...initialPatches: Patch<AsPatchable<S>>[]): Dispatch<AsPatchable<S>>;

export declare const AREA: Tag;

export declare const ARTICLE: Tag;

export declare const ASIDE: Tag;

export declare type AsPatchable<S> = S extends PatchableState<object> ? S : PatchableState<S>;

export declare type AttachedElementVode<S> = Vode<S> & {
    [$NODE]: ElementNode<S>;
    [$UNMOUNT_COUNT]?: number;
};

export declare type AttachedVode<S = PatchableState> = AttachedElementVode<S> | (Text & {
    [$NODE]?: never;
});

export declare const AUDIO: Tag;

export declare const B: Tag;

export declare const BASE: Tag;

export declare const BDI: Tag;

export declare const BDO: Tag;

export declare const BLOCKQUOTE: Tag;

export declare const BODY: Tag;

export declare const BR: Tag;

export declare const BUTTON: Tag;

export declare const CAMERA: Tag;

export declare const CANVAS: Tag;

export declare const CAPTION: Tag;

export declare function child<S = PatchableState>(vode: Vode<S>, index: number): ChildVode<S>;

export declare function childCount<S = PatchableState>(vode: Vode<S>): number;

/** get a slice of all children of a vode, if there are any */
export declare function children<S = PatchableState>(vode: ChildVode<S> | AttachedVode<S>): ChildVode<S>[] | undefined;

/** index in vode at which child-vodes start */
export declare function childrenStart<S = PatchableState>(vode: ChildVode<S> | AttachedVode<S>): 1 | 2 | -1;

export declare type ChildVode<S = PatchableState> = Vode<S> | TextVode | NoVode | Component<S>;

export declare const CIRCLE: Tag;

export declare const CITE: Tag;

export declare type ClassProp = string | string[] | Record<string, boolean | undefined | null> | "" | false | null | undefined;

export declare const CLIPPATH: Tag;

export declare const CODE: Tag;

export declare const COL: Tag;

export declare const COLGROUP: Tag;

export declare type Component<S = PatchableState> = (s: S) => ChildVode<S>;

export declare type ContainerNode<S = PatchableState> = DomElement & {
    /** the `VODE` (symbol) property is added to the container in `app()`.
     * it contains all necessary stuff for the vode app to function.
     * remove the container node to clear vode's resources */
    [$VODE]: {
        state: PatchableState<S>;
        vode: AttachedVode<S>;
        document: Document & {
            currentViewTransition?: ViewTransition | null;
        };
        renderSync: () => void;
        renderAsync: () => Promise<unknown>;
        syncRenderer: (cb: () => void) => void;
        asyncRenderer: ((cb: () => void) => ViewTransition) | null;
        qAsync: {} | undefined | null;
        isRendering: number;
        isAnimating: boolean;
        stats: Stats;
    };
};

/**
 * Creates a `ProxyStateContext` for type-safe access and manipulation of nested state.
 *
 * There are two ways to reach a subcontext:
 *
 * **1. Property chaining**: traverse the proxy directly via property access:
 * ```typescript
 * const ctx = context(state).user.profile.settings;
 * ```
 *
 * **2. Path producer function**: pass a callback that navigates
 * the state tree; needed if your intermediate path contains 'get', 'put' or 'patch' properties that would conflict with the context API:
 * ```typescript
 * const ctx = context(state, s => s.user.profile.settings);
 * ```
 *
 * Both forms return a `ProxyStateContext` that supports the same operations:
 * ```typescript
 * ctx.get();                               // read current value
 * ctx.patch({ theme: 'light' });           // update and trigger render
 * ctx.put({ lang: 'de', theme: 'light' }); // update without render (silent mutation)
 * ```
 *
 * @param state - The root `PatchableState` to create a context on
 * @param producePath - Optional path producer; receives a proxy of the state and should return the desired sub-node
 * @returns A `ProxyStateContext` rooted at the given path, with further property-chain access available
 */
export declare function context<S extends object, SS = S>(state: S | Omit<S, "patch" | typeof $STATS>): ProxyStateContext<AsPatchable<S>, SS>;

export declare function context<S extends object, SS>(state: S | Omit<S, "patch" | typeof $STATS>, producePath: (ctx: ProxyState<AsPatchable<S>>) => ProxyState<SS>): ProxyStateContext<AsPatchable<S>, SS>;

/** type safe way to create a patch. useful for type inference and autocompletion. */
export declare function createPatch<S = PatchableState>(p: Effect<S>): Patch<S>;

/**
 * create a patchable state object for a vode-app.
 * calls to `patch()` prior to `app()` initialization will queue the patches and apply them before the initial patches.
 * calls to `patch()` after `app()` initialization will apply the patch immediately and trigger a render as usual.
 */
export declare function createState<S extends object>(state: S | Omit<S, "patch" | typeof $STATS>): AsPatchable<S>;

export declare const DATA: Tag;

export declare const DATALIST: Tag;

export declare const DD: Tag;

export declare type DeepPartial<S> = {
    [P in keyof S]?: S[P] extends Array<infer I> ? Array<DeepPartial<I>> : DeepPartial<S[P]>;
};

export declare const DEFS: Tag;

/** unregister vode app from container and free resources
 * of all vodes inside the container.
 * removes all event listeners registered by vode
 * removes patch function from state object
 * leaves the DOM as is
 */
export declare function defuse<S = PatchableState>(container: ContainerNode<S>): void;

export declare const DEL: Tag;

export declare const DESC: Tag;

export declare const DETAILS: Tag;

export declare const DFN: Tag;

export declare const DIALOG: Tag;

export declare type Dispatch<S> = (action: Patch<S>, animated?: boolean) => void | Promise<void>;

export declare const DIV: Tag;

export declare const DL: Tag;

export declare type DomElement = HTMLElement | SVGSVGElement | MathMLElement;

export declare const DT: Tag;

/** a render object or something that evaluates eventually to one */
export declare type Effect<S> = IgnoredPatch | RenderPatch<S> | EffectFunction<S>;

export declare type EffectFunction<S> = (() => Patch<S>) | EventFunction<S> | Generator<Patch<S>> | AsyncGenerator<Patch<S>>;

export declare type ElementNode<S = PatchableState> = HTMLElement & SVGSVGElement & MathMLElement & Record<string, PropertyValue<S>>;

export declare const ELLIPSE: Tag;

export declare const EM: Tag;

export declare const EMBED: Tag;

export declare type EventFunction<S = PatchableState, E extends Event = Event> = (state: S, evt: E) => Patch<S>;

export declare type EventProp<S = PatchableState, E extends Event = Event> = EventFunction<S, E> | Patch<S>;

export declare interface EventsMap extends EventsMapBase {
}

declare type EventsMapBase = {
    [K in keyof HTMLElementEventMap as `on${K}`]: HTMLElementEventMap[K];
} & {
    [K in keyof SVGElementEventMap as `on${K}`]: SVGElementEventMap[K];
} & {
    [K in keyof MathMLElementEventMap as `on${K}`]: MathMLElementEventMap[K];
};

export declare const FEBLEND: Tag;

export declare const FECOLORMATRIX: Tag;

export declare const FECOMPONENTTRANSFER: Tag;

export declare const FECOMPOSITE: Tag;

export declare const FECONVOLVEMATRIX: Tag;

export declare const FEDIFFUSELIGHTING: Tag;

export declare const FEDISPLACEMENTMAP: Tag;

export declare const FEDISTANTLIGHT: Tag;

export declare const FEDROPSHADOW: Tag;

export declare const FEFLOOD: Tag;

export declare const FEFUNCA: Tag;

export declare const FEFUNCB: Tag;

export declare const FEFUNCG: Tag;

export declare const FEFUNCR: Tag;

export declare const FEGAUSSIANBLUR: Tag;

export declare const FEIMAGE: Tag;

export declare const FEMERGE: Tag;

export declare const FEMERGENODE: Tag;

export declare const FEMORPHOLOGY: Tag;

export declare const FENCEDFRAME: Tag;

export declare const FEOFFSET: Tag;

export declare const FEPOINTLIGHT: Tag;

export declare const FESPECULARLIGHTING: Tag;

export declare const FESPOTLIGHT: Tag;

export declare const FETILE: Tag;

export declare const FETURBULENCE: Tag;

export declare const FIELDSET: Tag;

export declare const FIGCAPTION: Tag;

export declare const FIGURE: Tag;

export declare const FILTER: Tag;

export declare const FOOTER: Tag;

export declare const FOREIGNOBJECT: Tag;

export declare const FORM: Tag;

export declare type FullVode<S = PatchableState> = [
tag: Tag,
props: Props<S> | ChildVode<S>,
...children: ChildVode<S>[]
];

export declare const G: Tag;

export declare const GEOLOCATION: Tag;

export declare const H1: Tag;

export declare const H2: Tag;

export declare const H3: Tag;

export declare const H4: Tag;

export declare const H5: Tag;

export declare const H6: Tag;

export declare const HEAD: Tag;

export declare const HEADER: Tag;

export declare const HGROUP: Tag;

export declare const HR: Tag;

export declare const HTML: Tag;

/** return vode representation of given DOM node */
export declare function hydrate<S = PatchableState>(element: DomElement | Text): Vode<S> | string | undefined;

export declare function hydrate<S = PatchableState>(element: DomElement | Text, prepareForRender: boolean): AttachedVode<S> | undefined;

export declare const I: Tag;

export declare const IFRAME: Tag;

export declare type IgnoredPatch = undefined | null | number | boolean | bigint | string | symbol | void;

export declare const IMAGE: Tag;

export declare const IMG: Tag;

export declare const INPUT: Tag;

export declare const INS: Tag;

export declare type JustTagVode = [tag: Tag];

export declare const KBD: Tag;

/**
 * **Keyed reconciliation** for vode. Reuse, reorder, insert and remove list items
 * by a stable `key` instead of by position. Use this when you have a use case where
 * the order of items can change dynamically, but you need to maintain the DOM reference
 * to the vode at the same position.
 *
 * ```ts
 * const state = {
 *   items: [
 *     { id: "1", label: "item 1" },
 *     { id: "2", label: "item 2" },
 *     { id: "3", label: "item 3" },
 *   ],
 * }
 *
 * app(container, state, (s) => [DIV,
 *   keyed([UL, { class: "todos" },
 *     ...s.items.map(it => [LI, { key: it.id }, it.label]),
 *   ]),
 * ]);
 * ```
 *
 * All direct children of the vode passed to `keyed()` must carry a unique string `key` in their props.
 * **key**s must be unique strings within a call and should be a *stable identity* of the
 * item.
 */
export declare function keyed<S extends PatchableState = PatchableState>(container: KeyedVode<S>): Vode<S>;

export declare type KeyedChild<S = PatchableState> = [
tag: Tag,
props: KeyedProps<S>,
...children: ChildVode<S>[]
];

export declare type KeyedProps<S = PatchableState> = Props<S> & {
    key: string;
};

export declare type KeyedVode<S = PatchableState> = [
tag: Tag,
props?: Props<S> | KeyedChild<S> | WideKeyedChild<S> | NoVode,
...children: (KeyedChild<S> | WideKeyedChild<S> | NoVode)[]
];

export declare const LABEL: Tag;

export declare const LEGEND: Tag;

export declare const LI: Tag;

export declare const LINE: Tag;

export declare const LINEARGRADIENT: Tag;

export declare const LINK: Tag;

export declare const MACTION: Tag;

export declare const MAIN: Tag;

export declare const MALIGNGROUP: Tag;

export declare const MALIGNMARK: Tag;

export declare const MAP: Tag;

export declare const MARK: Tag;

export declare const MARKER: Tag;

export declare const MASK: Tag;

export declare const MATH: Tag;

/** memoizes the resulting component or props by comparing element by element (===) with the
 * `compare` of the previous render. otherwise skips the render step (not calling `componentOrProps`)
 */
export declare function memo<S = PatchableState>(compare: unknown[], component: Component<S>): Component<S>;

export declare const MENCLOSE: Tag;

export declare const MENU: Tag;

/** merge `ClassProp`s regardless of structure */
export declare function mergeClass(...classes: ClassProp[]): ClassProp;

/** merge `Props` from left to right
 * utilizing `mergeStyle` for style properties and `mergeClass` for class properties.
 * @returns {Props<S>} merged Prop object or undefined if no props were provided
 */
export declare function mergeProps<S extends PatchableState = PatchableState>(...props: (Props<S> | null | undefined)[]): Props<S> | null | undefined;

/** merge state from source into target (deep merge).
 * used when patch() is called on the state.
 * @param target the target state object to merge into
 * @param source the source state object to pull values from
 * @param allowDeletion if true, passing key: undefined will delete the key from the target state
 */
export declare function mergeState(target: Record<string, unknown>, source: Record<string, unknown> | unknown | null | undefined, allowDeletion: boolean): Record<string, unknown>;

/** merge `StyleProp`s regardless of type
 * @returns {string} merged StyleProp */
export declare function mergeStyle(...props: StyleProp[]): StyleProp;

export declare const MERROR: Tag;

export declare const META: Tag;

export declare const METADATA: Tag;

export declare const METER: Tag;

export declare const MFENCED: Tag;

export declare const MFRAC: Tag;

export declare const MGLYPH: Tag;

export declare const MI: Tag;

export declare const MICROPHONE: Tag;

export declare const MLABELEDTR: Tag;

export declare const MMULTISCRIPTS: Tag;

export declare const MN: Tag;

export declare const MO: Tag;

export declare type MountFunction<S = PatchableState> = ((s: S, node: HTMLElement) => Patch<S>) | ((s: S, node: SVGSVGElement) => Patch<S>) | ((s: S, node: MathMLElement) => Patch<S>);

export declare const MOVER: Tag;

export declare const MPADDED: Tag;

export declare const MPATH: Tag;

export declare const MPHANTOM: Tag;

export declare const MPRESCRIPTS: Tag;

export declare const MROOT: Tag;

export declare const MROW: Tag;

export declare const MS: Tag;

export declare const MSPACE: Tag;

export declare const MSQRT: Tag;

export declare const MSTYLE: Tag;

export declare const MSUB: Tag;

export declare const MSUBSUP: Tag;

export declare const MSUP: Tag;

export declare const MTABLE: Tag;

export declare const MTD: Tag;

export declare const MTEXT: Tag;

export declare const MTR: Tag;

export declare const MUNDER: Tag;

export declare const MUNDEROVER: Tag;

export declare const NAV: Tag;

export declare const NONE: Tag;

export declare type NoPropsVode<S = PatchableState> = [tag: Tag, ...children: ChildVode<S>[]] | TextVode[];

/**
 * get the evaluated style object from any StyleProp.
 * Note: the style property keys get normalized during this process (e.g. fontSize becomes font-size)
 * @param style style prop (string, object, or null/undefined)
 * @returns the evaluated style object or null if the style is not defined
 */
export declare function normalizeStyle(style: StyleProp): StyleObject | null;

export declare const NOSCRIPT: Tag;

export declare type NoVode = undefined | null | number | boolean | bigint | void;

export declare const OBJECT: Tag;

export declare const OL: Tag;

export declare const OPTGROUP: Tag;

export declare const OPTION: Tag;

export declare const OUTPUT: Tag;

export declare const P: Tag;

/** a potentioal state change */
export declare type Patch<S> = Effect<S> | Promise<Effect<S>>;

export declare interface Patchable<S = object> {
    patch: Dispatch<S>;
}

export declare type PatchableState<S = object> = S & Patchable<S> & {
    [$STATS]: Stats;
};

export declare const PATH: Tag;

export declare const PATTERN: Tag;

export declare const PICTURE: Tag;

export declare const POLYGON: Tag;

export declare const POLYLINE: Tag;

export declare const PRE: Tag;

export declare const PROGRESS: Tag;

export declare type PropertyValue<S = PatchableState> = string | boolean | null | undefined | void | StyleProp | ClassProp | EventProp<S>;

export declare interface Props<S = PatchableState> extends Partial<Omit<HTMLElement, keyof (DocumentFragment & ElementCSSInlineStyle & GlobalEventHandlers)> & {
    [K in keyof EventsMap]: EventProp<S, EventsMap[K]>;
}> {
    [_: string]: unknown;
    xmlns?: string | null;
    class?: ClassProp;
    style?: StyleProp;
    /** called after the element was attached (and finished its rendering) */
    onMount?: MountFunction<S> | null | false;
    /** called right before the element is detached */
    onUnmount?: MountFunction<S> | null | false;
    /** used instead of original vode when an error occurs during rendering */
    catch?: ((s: S, error: Error) => ChildVode<S>) | ChildVode<S>;
    /** called every render after assignment of the DOM node.
     * receiving the new vode and the previously (attached) one.
     * 2 cases:
     * - `newVode` is attached, `oldVode` is undefined: initial node assignment
     * - `newVode` is attached, `oldVode` is defined: updated/checked */
    reconciled?: ((s: S, newVode: RenderedVode, oldVode: RenderedVode | undefined) => void) | null | false;
}

/** get properties object of a vode, if there is any */
export declare function props<S = PatchableState>(vode: ChildVode<S> | AttachedVode<S>): Props<S> | undefined;

declare type ProxyState<SubState> = SubState & {
    [K in keyof SubState]-?: NonNullable<SubState[K]> extends object | null ? ProxyState<NonNullable<SubState[K]>> : SubState[K];
};

export declare type ProxyStateContext<S extends PatchableState, SubState> = StateContext<S, SubState> & {
    [K in keyof SubState]-?: SubState[K] extends object | null ? ProxyStateContext<S, SubState[K]> : StateContext<S, SubState[K]>;
};

export declare type ProxySubContext<SubState> = SubContext<SubState> & {
    [K in keyof SubState]-?: SubState[K] extends object | null ? ProxySubContext<SubState[K]> : SubContext<SubState[K]>;
};

export declare const Q: Tag;

export declare const RADIALGRADIENT: Tag;

export declare const RECT: Tag;

export declare type RenderedVode = Vode & {
    [$NODE]: DomElement;
};

export declare type RenderPatch<S> = {} | DeepPartial<S>;

export declare const RP: Tag;

export declare const RT: Tag;

export declare const RUBY: Tag;

export declare const S: Tag;

export declare const SAMP: Tag;

export declare const SCRIPT: Tag;

export declare const SEARCH: Tag;

export declare const SECTION: Tag;

export declare const SELECT: Tag;

export declare const SELECTEDCONTENT: Tag;

export declare const SEMANTICS: Tag;

export declare const SET: Tag;

export declare const SLOT: Tag;

export declare const SMALL: Tag;

export declare const SOURCE: Tag;

export declare const SPAN: Tag;

/**
 * State context for type-safe access and manipulation of nested state paths
 * while still being able to access the parent state.
 */
export declare interface StateContext<S extends Patchable<S>, SubState> extends SubContext<SubState> {
}

/** stats about the overall patches & render times */
export declare type Stats = {
    patchCount: number;
    liveEffectCount: number;
    syncRenderPatchCount: number;
    asyncRenderPatchCount: number;
    syncRenderCount: number;
    asyncRenderCount: number;
    lastSyncRenderTime: number;
    lastAsyncRenderTime: number;
};

export declare const STOP: Tag;

export declare const STRONG: Tag;

export declare const STYLE: Tag;

/** normalized (kebab-case) style declaration object */
export declare type StyleObject = Record<string, CSSStyleDeclaration[keyof CSSStyleDeclaration]>;

export declare type StyleProp = string | (Record<number, never> & {
    [K in keyof CSSStyleDeclaration]?: CSSStyleDeclaration[K] | null;
}) | "" | false | null | undefined;

export declare const SUB: Tag;

/**
 * State context for type-safe access and manipulation of nested sub-state values without knowledge of the parent state.
 */
export declare interface SubContext<SubState> {
    /**
     * Reads the current value of the sub-state if it exists.
     *
     * @returns The current value, or undefined if the path doesn't exist
     */
    get(): SubState;
    /**
     * Updates the nested sub-state value WITHOUT triggering a render.
     * This performs a silent mutation of the parent state object.
     *
     * @param {SubState} value - The new value to assign
     */
    put(value: SubState): void;
    /**
     * Updates the nested sub-state value AND triggers a render.
     * This is the recommended way to update nested state in most cases.
     *
     * @param value - The new value or partial update to apply
     * @param animated - when true the patch runs through a view transition (if available)
     */
    patch(value: SubState | Partial<SubState> | DeepPartial<SubState>, animated?: boolean): void;
}

export declare const SUMMARY: Tag;

export declare const SUP: Tag;

export declare const SVG: Tag;

export declare const SWITCH: Tag;

export declare const SYMBOL: Tag;

export declare const TABLE: Tag;

export declare type Tag = keyof (HTMLElementTagNameMap & SVGElementTagNameMap & MathMLElementTagNameMap) | (string & {});

/** HTML tag of the vode (only if it is a Vode<S>). otherwise undefined if it has none, is a text node or a component function (not evaluated) */
export declare function tag<S = PatchableState>(v: ChildVode<S>): Tag | undefined;

export declare const TBODY: Tag;

export declare const TD: Tag;

export declare const TEMPLATE: Tag;

export declare const TEXT: Tag;

export declare const TEXTAREA: Tag;

export declare const TEXTPATH: Tag;

export declare type TextVode = string & {};

export declare const TFOOT: Tag;

export declare const TH: Tag;

export declare const THEAD: Tag;

export declare const TIME: Tag;

export declare const TITLE: Tag;

export declare const TR: Tag;

export declare const TRACK: Tag;

export declare const TSPAN: Tag;

export declare const U: Tag;

export declare const UL: Tag;

export declare const USE: Tag;

export declare const USERMEDIA: Tag;

export declare const VAR: Tag;

export declare const VIDEO: Tag;

export declare const VIEW: Tag;

export declare type Vode<S = PatchableState> = FullVode<S> | JustTagVode | NoPropsVode<S>;

/** type-safe way to create a vode. useful for type inference and autocompletion.
 *
 * - just a tag: `vode("div")` => `["div"]` --*rendered*-> `<div></div>`
 * - tag and props: `vode("div", { class: "foo" })` => `["div", { class: "foo" }]` --*rendered*-> `<div class="foo"></div>`
 * - tag, props and children: `vode("div", { class: "foo" }, ["span", "bar"])` => `["div", { class: "foo" }, ["span", "bar"]]` --*rendered*-> `<div class="foo"><span>bar</span></div>`
 * - identity: `vode(["div", ["span", "bar"]])` => `["div", ["span", "bar"]]` --*rendered*-> `<div><span>bar</span></div>`
 */
export declare function vode<S = PatchableState>(tag: Tag | Vode<S>, props?: Props<S> | ChildVode<S>, ...children: ChildVode<S>[]): Vode<S>;

export declare const WBR: Tag;

declare type WideChild<S> = ChildVode<S> | (Tag | Props<S> | WideChild<S>)[];

/** necessary for children passed by using spread operator */
declare type WideKeyedChild<S = PatchableState> = (Tag | KeyedProps<S> | WideChild<S>)[];

export { }
