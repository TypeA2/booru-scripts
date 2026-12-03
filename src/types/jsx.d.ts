import "solid-js";
import { BetterTagBox } from "../Awoobooru4/BetterTagBox";
import { TagBox } from "../Awoobooru4/TagBox";
import { ErrorList } from "../Awoobooru4/ErrorList";
import { TagList } from "../Awoobooru4/TagList";

declare module "solid-js" {
    namespace JSX {
        interface SvgSVGAttributes<T> {
            transform?: string;
        }

        interface IntrinsicElements {
            "better-tag-box": JSX.HTMLAttributes<BetterTagBox>;
            "btb-tag-box": JSX.HTMLAttributes<TagBox>;
            "btb-error-list": JSX.HTMLAttributes<ErrorList>;
            "btb-tag-list": JSX.HTMLAttributes<TagList>;
        }
    }
}
