import { ApiTag, CATEGORY_TO_NAME, DISPLAY_ORDER, MetaTag, NormalTag, NormalTagCategory, sanitize_tag_string, Tag } from "./Tag";
import Logger from "../utils/Logger";
import type { BetterTagBox } from "./BetterTagBox";
import { mount } from "../utils/awoo-jsx";
import { DELETE, EDIT } from "../utils/icons";

const logger = new Logger("TagList");

const RESOLVE_DELAY = 500 as const;

export class TagList extends HTMLElement {
    private _btb: BetterTagBox;
    private _initialized: boolean = false;

    private _list_elements = new Map<(typeof DISPLAY_ORDER)[number], HTMLUListElement>();

    private _tags: { [key: string]: Tag } = {};

    public constructor(btb: BetterTagBox) {
        super();

        this._btb = btb;
    }

    public connectedCallback() {
        if (this._initialized) {
            return;
        }

        this._initialized = true;

        const list_container = mount(<div id="awoo-tag-list" class="p-2 h-fit space-y-1 card"/>);

        for (const segment of DISPLAY_ORDER) {
            const el = mount(<ul data-tag-type={segment}/>) as HTMLUListElement;

            this._list_elements.set(segment, el);
            list_container.appendChild(el);
        }

        this.appendChild(list_container);

        setInterval(this._resolve_pending.bind(this), RESOLVE_DELAY);
    }

    public get tag_string(): string {
        return this.tag_names.join(" ");
    }

    public set tag_string(value: string) {
        logger.info("Set to", this.tag_string);

        this.clear();

        sanitize_tag_string(value).map(t => this.apply_tag(Tag.parse_tag(t)!));
    }

    public get tag_names(): string[] {
        return Object.values(this._tags).map(t => t.tag_string());
    }

    public get length(): number {
        return Object.keys(this._tags).length;
    }

    public get normal_tag_count(): number {
        return Object.values(this._tags).reduce((i, tag) => (tag instanceof NormalTag) ? i + 1 : i, 0);
    }

    public count_for_category(category: (typeof DISPLAY_ORDER)[number]): number {
        return this._list_elements.get(category)!.children.length;
    }

    public apply_tag(tag: Tag) {
        logger.info("Applying", tag);

        tag = Tag.parse_tag(tag)!;

        // Metatags are handled separately
        if (tag instanceof MetaTag) {

            switch (tag.unique_name()) {
                case "parent": {
                    if (!tag.is_add) {
                        // Parent is being removed
                        this.remove_tag(tag);
                        return;
                    }
                    break;
                }
            }

            // Store as normal
            this._store_tag(tag);
            return;
        }

        // Move to pending if already present
        //if (this._has_tag(tag)) {
        //    this._remove_tag(tag);
        //}

        if (tag.is_add) {
            // Potentially overwrite existing pending tags
            this._store_tag(tag);
        } else {
            this.remove_tag(tag);
        }
    }

    public apply_tags(tag_string: string) {
        sanitize_tag_string(tag_string).map(t => this.apply_tag(Tag.parse_tag(t)!));
    }

    public toggle_tag(tag: Tag) {
        if (this.has_tag(tag)) {
            this.remove_tag(tag);
        } else {
            this._store_tag(tag);
        }
    }

    public remove_tag(tag: Tag) {
        delete this._tags[tag.unique_name()];

        this._hide_tag(tag);

        this._btb.tag_list_updated();
    }

    public clear() {
        this._tags = {};

        this._list_elements.forEach(el => el.replaceChildren());
    }

    public rebuild() {
        // Re-parse everything from text
        // This is technically dog slow, but we're only ever
        // dealing with a few hundred tags at most so whatever
        this.tag_string = this.tag_string;
    }

    private _store_tag(tag: Tag) {
        const had_tag = this.has_tag(tag);
        this._tags[tag.unique_name()] = tag;

        if (had_tag) {
            logger.info("Updating to", this._make_list_element(tag));
            this._update_tag(tag);
        } else {
            this._show_tag(tag);
        }

        this._btb.tag_list_updated();
    }

    public has_tag(tag: Tag | string) {
        if (tag instanceof Tag) {
            return Object.prototype.hasOwnProperty.call(this._tags, tag.unique_name());
        } else {
            return this.has_unique_tag(tag);
        }
    }
    public has_unique_tag(tag: string) { return Object.prototype.hasOwnProperty.call(this._tags, tag); }
    public get_unique_tag(tag: string) { return this._tags[tag]; }

    private _show_tag(tag: Tag) {
        const sublist = (tag instanceof NormalTag)
            ? this._list_elements.get(tag.category)!
            : this._list_elements.get("meta-meta")!;

        if (sublist.children.length == 0) {
            sublist.appendChild(this._make_list_element(tag));
        } else {
            // Find correct alphabetical position
            for (const child of sublist.children) {
                if ($(child).data("key") > tag.unique_name()) {
                    $(this._make_list_element(tag)).insertBefore(child);
                    return;
                }
            }

            sublist.append(this._make_list_element(tag));
        }
    }

    private _make_list_element(tag: Tag): HTMLLIElement {
        const res = mount(<li class="awoo-tag-list-tag"/>) as HTMLLIElement;

        res.dataset.key = tag.unique_name();
        res.dataset.isDeprecated = (tag instanceof NormalTag && tag.is_deprecated).toString();

        if (tag instanceof NormalTag && tag.category === "unknown") {
            res.dataset.status = "pending";
        }

        const link = mount(
            <a target="_blank" href={`/posts?tags=${tag.search_string()}`}>
                {tag.display_name()}
            </a>
        );

        if (tag instanceof MetaTag && tag.key === "rating") {
            // Spacing, since these don't have edit icons
            res.appendChild(mount(<span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>));
        } else {
            const remove = mount(<a href="#">{DELETE.cloneNode(true)}</a>);
            remove.addEventListener("click", e => {
                e.preventDefault();

                this.remove_tag(tag);
            });

            const edit = mount(<a href="#">{EDIT.cloneNode(true)}</a>);
            edit.addEventListener("click", e => {
                e.preventDefault();

                this._edit_tag(tag);
            });

            res.append(remove, " ", edit, " ");

            if (tag instanceof NormalTag) {
                link.classList.add(`tag-type-${tag.category_id}`);
            }
        }

        res.append(link);

        return res;
    }

    private _hide_tag(tag: Tag) {
        $(this).find(`li[data-key="${tag.unique_name()}"]`).remove();
    }

    private _update_tag(tag: Tag) {
        $(this)
        .find(`li[data-key="${tag.unique_name()}"]`)
        .replaceWith(this._make_list_element(tag));
    }

    private _edit_tag(tag: Tag) {
        this.remove_tag(tag);

        const value = tag.display_name();

        const input = this._btb.tag_box.input;

        input.value = value;
        input.select();
        input.setSelectionRange(value.length, value.length);
        $(input).autocomplete("search", value);
    }

    private async _resolve_pending() {
        const tags = $("#awoo-tag-list .awoo-tag-list-tag[data-status='pending']").slice(0, 200);
        
        if (tags.length === 0) {
            return;
        }

        tags.attr("data-status", "processing");

        const request = {
            limit: 200,
            search: {
                name: tags.map((_, e) => e.dataset.key).get(),
                hide_empty: true,
            },
            only: "id,name,is_deprecated,category",
            _method: "get"
        };

        logger.info("POST /tags.json", request);

        const res = await $.ajax("/tags.json", {
            method: "POST",
            dataType: "json",
            data: request
        }) as ApiTag[];

        res.forEach(tag => {
            Tag.register(tag.name, tag.category.toString() as keyof typeof CATEGORY_TO_NAME, tag.is_deprecated);
        });

        tags.attr("data-status", "checked");

        if (res.length > 0) {
            this.rebuild();
        }
    }
}

customElements.define("btb-tag-list", TagList);
