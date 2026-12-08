import { mount } from "../utils/awoo-jsx";
import type { BetterTagBox } from "./BetterTagBox";

import "jqueryui";

export class TagBox extends HTMLElement {
    public static formAssociated = true;
    
    private _btb: BetterTagBox;
    private _initialized: boolean = false;

    private _input = mount(<input type="text" id="awoo-tag-box" />) as HTMLInputElement;

    public constructor(btb: BetterTagBox) {
        super();

        this._btb = btb;
    }

    public connectedCallback() {
        if (this._initialized) {
            return;
        }

        this._initialized = true;

        this.append(this._input);
    }

    public get input(): HTMLInputElement {
        return this._input;
    }

    public get text(): string {
        return this._input.value.trim();
    }

    public set text(val: string) {
        this._input.value = val.trim();
    }

    public text_reset(): string {
        const res = this.text;
        this.text = "";
        return res;
    }
}

customElements.define("btb-tag-box", TagBox);
