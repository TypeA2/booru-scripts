import Feature from "./Feature";
import Logger from "../utils/Logger";
import { mount } from "../utils/awoo-jsx";
import { make_dialog } from "../utils/DanbooruUtils";

interface Option {
    key: string;
    caption: string;
}

interface EnableOption extends Option {
    type: "enable";
    defval: boolean;
}

interface TableSelectColumn {
    type: "select";
    key: string;
    options: string[];
}

interface TableRegexColumn {
    type: "regex";
    key: string;
}

interface TableTextColumn {
    type: "text";
    key: string;
}

type TableColumn = TableSelectColumn | TableRegexColumn | TableTextColumn;
type TableValue = {
    [key: string]: string
};

interface TableOption extends Option {
    type: "table";
    columns: TableColumn[];
    defval: TableValue[];
}

const logger = new Logger("Options");

interface FeatureRegistry {
    feature: typeof Feature;
    instance: Feature | null;
}

export default class Options {
    private static features: { [key: string]: FeatureRegistry; } = {};

    private static _menu: HTMLElement | null = null;

    static {
        window.addEventListener("storage", this.storage_change);

        const options_button = mount(<a id="awoobooru-options" class="py-1.5 px-3" href="#">Awoobooru</a>);

        $(options_button).on("click", e => {
            e.preventDefault();

            // Persist menu state
            if (!this._menu) {
                this._menu = mount(this._make_menu());
            }

            make_dialog("Awoobooru settings", this._menu).open();
        });

        // $(options_button).insertBefore("#nav-more");
    }

    private static get_value<T>(key: string): T {
        return JSON.parse(localStorage.getItem(key) || "null");
    }

    private static set_value(key: string, value: unknown): void {
        localStorage.setItem(key, JSON.stringify(value));
    }
    
    private static storage_change(e: StorageEvent): void {
        /* Not for us */
        if (!e.key?.startsWith("awoo.")) {
            return;
        }

        const old_val = JSON.parse(e.oldValue!);
        const new_val = JSON.parse(e.newValue!);

        const enabled_match = e.key.match(/awoo\.([a-zA-Z]+).enabled/);
        if (enabled_match) {
            if (new_val === true && old_val !== true) {
                this.features[enabled_match[0]].instance?.enable();
            } else {
                this.features[enabled_match[0]].instance?.disable();
            }
        } else {
            logger.warn(`Ignoring update for ${e.key} (newValue: ${e.newValue})`);
        }
    }

    public static register_feature(type: typeof Feature) {
        if (type.name in this.features) {
            throw new Error(`Feature already registered: ${type.name}`);
        }

        this.features[type.name] = {
            feature: type,
            instance: null
        };

        logger.info("Registered", type.name);
    }

    public static enable(features: typeof Feature[]) {
        for (const feature of features) {
            if (!(feature.name in this.features)) {
                throw new Error(`Unregistered feature: ${feature.name}`);
            }

            // It's derived, trust me bro
            // @ts-expect-error It's not an abstract class here
            const instance: Feature = new feature();
            this.features[feature.name].instance = instance;
            
            const key = `awoo.${feature.name}.enabled`;
            switch (this.get_value<boolean>(key)) {
                // Previously disabled
                case false:
                    break;

                case null:
                    this.set_value(key, true); /* Default to enabled */

                    /* fallthrough */

                case true:
                    instance.enable();
                    break;
            }
            
        }
    }

    private static _make_menu(): HTMLElement {
        const tabs = mount(<div class="tab-list thin-x-scrollbar"></div>);
        tabs.appendChild(this._make_tab("General", 0, "active-tab"));

        const panels = mount(<div class="tab-panels"></div>);
        panels.appendChild(this._make_general_panel());

        // All registered features, not just active ones
        Object.values(this.features).forEach((r, i) => {
            tabs.appendChild(this._make_tab(r.feature.name, i + 1));
            panels.appendChild(this._make_panel(i + 1));
        });

        const panel = mount(<div id="awoo-settings" class="tab-panel-component horizontal-tab-panel" x-data="{ active: 0 }">
            {tabs}
            {panels}
        </div>);

        return panel;
    }

    private static _make_tab(title: string, idx: number, class_list: string = ""): HTMLElement {
        const res = mount(<a class={`tab ${class_list}`} href="#">{title}</a>);

        res.setAttribute("x-bind:class", `{ 'active-tab': active === ${idx} }`);
        res.setAttribute("x-on:click.prevent", `active = ${idx}`);

        return res;
    }

    private static _make_panel(idx: number, class_list: string = ""): HTMLElement {
        const res = mount(<div class={`tab-panel ${class_list}`}></div>);

        res.setAttribute("x-bind:class", `{ 'active-tab': active === ${idx} }`);

        return res;
    }

    private static _make_general_panel(): HTMLElement {
        const panel = this._make_panel(0, "active-tab");

        const form = mount(<form class="simple_form"></form>);

        Object.values(this.features).forEach((r, i) => {
            const name = r.feature.name;
            form.appendChild(
                this._make_toggle(
                    name.endsWith("Feature") ? name.substring(0, name.length - 7) : name,
                    r.feature.hint
                )
            );
        });

        panel.appendChild(form);

        return panel;
    }

    private static _make_toggle(caption: string, hint: string): HTMLElement {
        return mount(
            <div class="input stacked-input boolean">
                <label class="boolean">{caption}</label>
                <input class="toggle-switch boolean" type="checkbox" />
                <span class="hint fineprint">{hint}</span>
            </div>
        );
    }
}
