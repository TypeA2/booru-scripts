import { mount } from "../utils/awoo-jsx";
import type { BetterTagBox } from "./BetterTagBox";

export class ErrorList extends HTMLElement {
    private _btb: BetterTagBox;
    private _initialized: boolean = false;

    private _list!: HTMLUListElement;

    public constructor(btb: BetterTagBox) {
        super();

        this._btb = btb;
    }

    public connectedCallback() {
        if (this._initialized) {
            return;
        }

        this._initialized = true;

        this._list = mount(<ul/>) as HTMLUListElement;
        this.appendChild(mount(<div id="awoo-error-list" class="p-2 h-fit space-y-1 card">{this._list}</div>));
    }

    public clear() {
        $(this._list).children().remove();
    }

    public add(msg: string) {
        this._list.appendChild(mount(<li class="awoo-tag-error">{msg}</li>));
    }

    public get length(): number {
        return this._list.children.length;
    }
}

customElements.define("btb-error-list", ErrorList);
