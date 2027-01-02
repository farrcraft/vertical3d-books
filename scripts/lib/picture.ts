/** A place to look from, in the editor's right-handed world with Y up. */
export interface View {
    eye: [number, number, number];
    lookAt: [number, number, number];
    /** The field of view in degrees. */
    fov: number;
}

interface Base {
    /** The file written, in the images directory beside the topic's pictures.ts. */
    image: string;
    /** A model in shared/models, without its extension. It runs before the script. */
    model: string;
    /** Editor commands that turn the model into the scene shown. */
    script: string;
    view: View;
}

/** A frame of the editor's own window, cut down to the part under discussion. */
export interface Capture extends Base {
    kind: 'capture';
    /** The window's size in pixels. A smaller window makes the handles larger beside the model. */
    window: [number, number];
    /** The rectangle kept, as x, y, width and height in the window's pixels. */
    crop: [number, number, number, number];
    /**
     * 'shipped' for the areas a new user sees, with their own views, or areas of the picture's own. Default
     * 'one-view', the Perspective view alone.
     */
    layout?: 'one-view' | 'shipped' | Area;
    /** Changes to the release's fixed views, by name. The Perspective view also takes the picture's `view`. */
    cameras?: Partial<Record<'Front' | 'Back' | 'Left' | 'Right' | 'Top' | 'Bottom' | 'Perspective', FixedView>>;
}

/** An area of the editor's window, or a split into several, as the release's layout.json writes them. */
export type Area =
    | { split: 'horizontal' | 'vertical'; share?: number; children: readonly Area[] }
    | { share?: number; editors: readonly { kind: string; camera?: string; shading?: string }[] };

/** Where a fixed view looks, and how much it shows. */
export interface FixedView {
    eye?: [number, number, number];
    lookat?: [number, number, number];
    /** Half the height an orthographic view shows, in the scene's units. */
    zoom?: number;
    /** Whether the view is orthographic, as every one but Perspective is. */
    orthographic?: boolean;
    /** The field of view in degrees, for a view that isn't orthographic. */
    fov?: number;
}

/** A scene built in the editor, exported as RIB, relit here and rendered by moya. */
export interface Render extends Base {
    kind: 'render';
    size: [number, number];
    /**
     * Objects cut out on white, RIB of a set for the model to stand in, or 'exported' for the scene as the editor
     * exports it, with its own lights and surfaces. Default 'cut-out'.
     */
    set?: 'cut-out' | 'exported' | { rib: string };
    /** The Samples of the editor's render settings, for an 'exported' set. Default 16. */
    samples?: number;
}

export type Picture = Capture | Render;
