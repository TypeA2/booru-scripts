import Feature from "./Feature";
import Options from "./Options";
import Logger from "../utils/Logger";
import { CATEGORY_TO_NAME, MetaTag, MetaTagCategories, MetaTagCategory, NormalTag, NormalTagCategories, sanitize_tag_string, Tag } from "./Tag";
import Autocorrect from "./Autocorrect";
import { Page, PageManager } from "./PageManager";
import { mount } from "../utils/awoo-jsx";
import { ErrorList } from "./ErrorList";
import { TagList } from "./TagList";
import { TagBox } from "./TagBox";
import { EditHistory } from "./EditHistory";

const logger = new Logger("BetterTagBox");

function node_is_html(node: Node): node is HTMLElement {
    return node.nodeType === Node.ELEMENT_NODE;
}

const GIRL_CHARCOUNTERS  = new Set([ "1girl",  "2girls",  "3girls",  "4girls",  "5girls",  "6+girls"  ]);
const BOY_CHARCOUNTERS   = new Set([ "1boy",   "2boys",   "3boys",   "4boys",   "5boys",   "6+boys"   ]);
const OTHER_CHARCOUNTERS = new Set([ "1other", "2others", "3others", "4others", "5others", "6+others" ]);

const MUTUALLY_EXCLUSIVE: (string | string[])[][] = [
    [ ...GIRL_CHARCOUNTERS ],
    [ ...BOY_CHARCOUNTERS ],
    [ ...OTHER_CHARCOUNTERS ],
    [ [ "commentary_request", "partial_commentary" ], ["commentary", "untranslatable_commentary"] ],
    [ "solo", [ ...GIRL_CHARCOUNTERS.difference(new Set([ "1girl" ]))] ],
    [ "solo", [ ...BOY_CHARCOUNTERS.difference(new Set([ "1boy" ]))] ],
    [ "solo", [ ...OTHER_CHARCOUNTERS.difference(new Set([ "1other" ]))] ],
];

export class BetterTagBox extends HTMLElement {
    public static formAssociated = true;

    private _initialized: boolean = false;

    private _tag_box = new TagBox(this);
    public get tag_box() { return this._tag_box; }

    private _error_list = new ErrorList(this);
    private _tag_list = new TagList(this);

    private _history = new EditHistory();

    public async connectedCallback() {
        if (this._initialized) {
            return;
        }

        this._initialized = true;

        logger.info("Initializing on", this);

        const copy_tags = mount(<a href="#">Copy tags</a>);
        copy_tags.addEventListener("click", async e => {
            e.preventDefault();
            await navigator.clipboard.writeText(this._tag_list.tag_string);
            Danbooru.Utility.notice("Tags copied");

            $(copy_tags).trigger("blur");
        });

        const paste_tags = mount(<a href="#">Paste tags</a>);
        paste_tags.addEventListener("click", async e => {
            e.preventDefault();
            this._tag_list.apply_tags(await navigator.clipboard.readText());
            Danbooru.Utility.notice("Tags pasted");

            $(copy_tags).trigger("blur");
        });

        const copy_controls = mount(
            <span id="awoo-copy-controls">
                {copy_tags}
                {" | "}
                {paste_tags}
            </span>
        );

        this.append(
            this._tag_box,
            copy_controls,
            this._error_list,
            this._tag_list,
        );

        const override_check = mount(<input class="boolean optional toggle-switch" type="checkbox" id="awoo-override-check" />);

        $(override_check).on("input", this.tag_list_updated.bind(this));

        $("#form input[type='submit']").after(
            mount(<div class="input inline-input inline-toggle-switch boolean !m-0" id="awoo-override-check-container">
                {override_check}
                <label class="boolean optional" for="awoo-override-check">Skip check</label>
            </div>)
        );

        const _this = this;

        // Configure autocomplete
        // https://github.com/danbooru/danbooru/blob/7ee8d101c9e0831568f622f49d6941a8229ba0fc/app/javascript/src/javascripts/autocomplete.js#L18
        $.widget("ui.autocomplete", $.ui.autocomplete, {
            options: {
                delay: 0,
                minLength: 1,
                autoFocus: false,
                classes: { "ui-autocomplete": "absolute cursor-pointer max-w-480px max-h-480px text-sm border shadow-lg thin-scrollbar", },
                focus: () => false,
            },
            _create: function () {
                this.element.on("keydown.Autocomplete.tab", null, "tab", _this._on_autocomplete_tab.bind(_this));

                (this as unknown as { _super(): void; })._super();
            },
            _renderItem: (list: JQuery<HTMLUListElement>, item: JQuery<HTMLLIElement>) => {
                item.data("ui-autocomplete-item", item);
                return list.append(item);
            }
        });

        // Re-implement autocomplete to have more control
        $(this._tag_box.input).autocomplete({
            select: (e, ui) => {
                e.preventDefault();

                const el = ui.item as JQuery<HTMLLIElement>;

                this._tag_box.text = (el.data("is-negated") ? "-" : "") + el.data("autocomplete-value");
                //this._try_add_tag(this.tag_box);
            },
            source: async (req: { term: string; }, res: (data: JQuery<HTMLLIElement>[]) => void) => {
                res(await this._autocomplete_source(req.term));
            },
        }).on("keydown", this._tag_box_keydown.bind(this));

        // Disable old autocomplete
        try {
            
            //$("#post_tag_string")
            //    .removeAttr("data-autocomplete")
            //    .off("selectionchange")
            //    .autocomplete("destroy");
        } catch {
            /* May throw since autocomplete may not be initialized yet, just ignore */
        }

        //$("#post_tag_string").data("uiAutocomplete", { close: () => {}, option: () => {} });

        // Some UI tweaks for coherency
        $("label[for='post_tag_string']").attr("for", "awoo-tag-box");

        $("#post_tag_string, #post_tag_string + .hint").css("display", "none");

        $("#post_tag_string").on("change", e => {
            this._tag_list.tag_string = (e.target as HTMLTextAreaElement).value;
        });

        $(document).off("change.danbooru", ".related-tags input")
            .on("change.danbooru", ".related-tags input", e => this._toggle_tag(e.originalEvent!))
            .off("click.danbooru", ".related-tags .tag-list a");

        Danbooru.RelatedTag.update_selected = _ => this._update_selected_tags();
        Danbooru.RelatedTag.toggle_tag = e => this._toggle_tag(e);

        // We can register a post's current tags
        $("#tag-list li[data-tag-name]").each((_, el) => {
            const tag = el.dataset.tagName!;
            const type = el.className.match(/tag-type-(\d)/)![1] as keyof typeof CATEGORY_TO_NAME;
            Tag.register(tag, type, el.dataset.isDeprecated === "true");
        });

        // Update checked tags once they're loaded
        new MutationObserver((_, observer) => {
            if ($("#related-tags-container li a[data-tag-name]").length > 0) {
                this._update_selected_tags();

                $("#related-tags-container li a[data-tag-name]").each((_, el) => {
                    const tag = el.dataset.tagName!;
                    const type = el.className.match(/tag-type-(\d)/)![1] as keyof typeof CATEGORY_TO_NAME;
                    
                    // Don't preregister metatags (they sometimes appear)

                    if (!tag.includes(":") || !MetaTagCategories.includes(tag.split(":")[0] as MetaTagCategory)) {
                        Tag.register(tag, type, false);
                    }
                });

                this._tag_list.rebuild();

                // observer.disconnect();
            }

        }).observe($("#related-tags-container")[0], { childList: true });

        // Re-trigger if it's already loaded (probably the case)
        if ($(".related-tags").length > 0) {
            $(document).trigger("danbooru:show-related-tags");
        }

        /* Just intercept all related tags clicks, this results in more consistent behavior */
        $("#related-tags-container").on("click", "a[data-tag-name]", e => this._toggle_tag(e as unknown as Event));

        // Parse special metatags we need to work properly

        const initial_tags = sanitize_tag_string($("#post_tag_string").val() as string || "");
        const initial_parent = $("#post_parent_id").val();
        if (initial_parent) {
            initial_tags.push(`parent:${initial_parent}`);
        }

        const initial_rating = $("#form input[name='post[rating]']:checked").val();
        if (initial_rating) {
            initial_tags.push(`rating:${initial_rating}`);
        }

        // TODO
        // Initial pools, favgroups

        // External inputs that should be reflected in the tag list
        $("#post_parent_id").on("input", e => {
            this._apply_tag(`parent:${$(e.target).val()}`);
        });

        $("#form input[name='post[rating]']").on("click", e => {
            this._apply_tag(`rating:${$(e.target).val()}`);
        });

        /* Make the source's arttag always an arttag, even if it doesnt exist yet */
        initial_tags.map(tag => {
            if (tag === $(".source-data-content a.tag-type-1").text()) {
                if (Tag.registered(tag) && Tag.safe_recall(tag).category === "artist") {
                    return tag;
                } else {
                    return `artist:${tag}`;
                }
            }

            return tag;
        }).forEach(tag => this._apply_tag(tag));

        //
        switch (PageManager.current_page()) {
            case Page.UploadSingle: {
                this._tag_box.input.focus();

                /* Non-web sources don't have source data */
                if ($(".source-data").length > 0) {
                    new MutationObserver(_ => this._commentary_changed() )
                        .observe(
                            $(".post_artist_commentary_original_description .dtext-mirror")[0],
                            { childList: true }
                        );
            
                    $("#post_artist_commentary_original_title").on("change", _ => this._commentary_changed() );
                }
                break;
            }

            case Page.ViewPost: {
                new MutationObserver(_ => {
                    if ($("#edit").is(":visible")) {
                        this._tag_box.input.focus();
                    }
                }).observe($("#edit")[0], { attributes: true, attributeFilter: [ "style" ] });

                // Pre-fetch commentary, a SURELY TEMPORARY HACK
                const commentary = await fetch(`/posts/${Danbooru.Utility.meta("post-id")}/artist_commentary.json?only=original_title,original_description`).then(r => r.json());
                const dummy = mount(<span id="awoo-commentary-dummy">
                    <textarea id="awoo-commentary-title">{commentary.original_title}</textarea>
                    <textarea id="awoo-commentary-description">{commentary.original_description}</textarea>
                </span>);

                $(document.body).append(dummy);
                break;
            }
        }
    }

    private _on_autocomplete_tab(e: JQuery.KeyDownEvent) {
        // TODO: only allow removal of deprecated tags, not addition
        e.preventDefault();

        const input = $(this._tag_box.input);
        const instance = input.autocomplete("instance");
        const menu = (instance.menu as unknown as JQuery<HTMLElement> & { element: JQuery<HTMLElement>; }).element;

        /* Not actually doing autocomplete */
        if (!menu.is(":visible")) {
            logger.info("Autocomplete not visible");

            // So just add the current tag string
            this._apply_tag(this._tag_box.text_reset(), true);
            return;
        }

        /* Autocomplete is open but nothing in focus -> select first one */
        const el = (menu.has(".ui-state-active").length === 0)
            ? menu.find(".ui-menu-item").first()
            : menu.find(".ui-state-active").parent();

        const value = el.data("autocomplete-value") as string;

        const sanitize = (s: string) => s
            .toLowerCase()
            .trim()
            .replaceAll(" ", "_");

        const original_query = sanitize(el.data("original-query") as string);
        
        const is_negated = original_query[0] === "-";
        
        input.autocomplete("close");
        this._apply_tag((is_negated ? "-" : "") + value, true);
        this._tag_box.text = "";
    }

    private async _autocomplete_source(query: string): Promise<JQuery<HTMLLIElement>[]> {
        // TODO maybe we can cache this, it's for a single page anyway
        const is_negated = query[0] === "-";

        const param = $.param({
            "search[query]": is_negated ? query.slice(1) : query,
            "search[type]": "tag_query",
            "limit": Danbooru.Autocomplete.MAX_RESULTS,
            "version": Danbooru.Autocomplete.VERSION
        });

        const res = await fetch(`/autocomplete?${param}`, {
            method: "GET",
            mode: "same-origin",
        });

        const items = $(await res.text()).find("li").toArray().map(e => $(e));

        items.forEach(e => {
            e.data("original-query", query)
             .data("is-negated", is_negated);

            // Register everything since we're getting the data anyway
            Tag.register(e.data("autocomplete-value"), e.data("autocomplete-category"), e.data("autocomplete-is-deprecated"));
        });

        return items as JQuery<HTMLLIElement>[];
    }

    private _apply_tag(tag: string, add_to_history: boolean = false) {
        tag = tag.toLowerCase();

        logger.info(`Applying: "${tag}"`);

        if (!tag) {
            return;
        }

        const is_add = tag[0] !== "-";

        /* Don't autocorrect tag removals, this gets in the way of removing typos  */
        if (is_add) {
            [tag, ] = Autocorrect.correct_tag(tag);
        }

        // const parsed = TagRegistry.parse_tag(is_negated ? tag.slice(1) : tag);
        const parsed = Tag.parse_tag(tag);

        logger.info("Adding", tag, parsed);

        if (!parsed) {
            /* Can't parse it, what to do? */
            // this.parentElement?.classList.add("field_with_errors");

            // $(this._tag_box.input).one("input", e => this.parentElement?.classList.remove("field_with_errors"));
            return;
        }
        
        this.parentElement?.classList.remove("field_with_errors");

        this._tag_list.apply_tag(parsed);

        if (add_to_history) {
            this._add_to_history(parsed);
        }
        // this.tag_list_updated();
    }

    private _tag_box_keydown(e: JQuery.KeyDownEvent) {
        switch (e.key) {
            case "Enter":
                this._apply_tag(this._tag_box.text_reset(), true);

                if (e.ctrlKey) {
                    e.preventDefault();
                    $("#form input[type='submit']").trigger("click");
                    return;
                }
                break;

            case " ":
                e.preventDefault();

                $(this._tag_box.input).autocomplete("close");

                this._apply_tag(this._tag_box.text_reset(), true);
                break;

            case "ArrowLeft":
            case "Backspace":
                if ((e.target as HTMLInputElement).selectionStart === 0) {
                    e.preventDefault();

                    const input = $(this._tag_box.input);
                    const instance = input.autocomplete("instance");
                    const menu = (instance.menu as unknown as JQuery<HTMLElement> & { element: JQuery<HTMLElement>; }).element;
                    
                    // Don't undo if autocomplete menu is visible and there's text, this feels awkward
                    if ((menu.is(":visible") && e.target.value.length > 0) || !this._try_undo(e.key === "Backspace")) {
                        e.target.value = "";

                        input.autocomplete("close");
                    }
                }
                break;
        }
    }

    private _toggle_tag(e: Event): void {
        e.preventDefault();
        e.stopImmediatePropagation();

        const tag: string = $(e.target!).closest("li").find("a").data("tag-name");

        logger.info("Toggling", tag);

        this._tag_list.toggle_tag(Tag.parse_tag(tag)!);
        // this.tag_list_updated();
    }

    private _update_selected_tags() {
        $(".related-tags li").each((_, el) => {
            const li = $(el);

            const tag_name = li.find("a[data-tag-name]").data("tag-name");

            if (this._tag_list.has_tag(Tag.parse_tag(tag_name)!)) {
                logger.debug("Selecting", li.find("a[data-tag-name]"));

                li.addClass("selected").find("input").prop("checked", true);
            } else {
                li.removeClass("selected").find("input").prop("checked", false);
            }
        });
    }

    public tag_list_updated() {
        $("#post_tag_string").val(this._tag_list.tag_string).trigger("input.$");

        this._update_selected_tags();

        // These do things
        if (this._tag_list.has_unique_tag("rating")) {
            const tag = this._tag_list.get_unique_tag("rating") as MetaTag;
            const rating = tag.value[0];

            $(`#post_rating_${rating}`).prop("checked", true);
        }

        if (this._tag_list.has_unique_tag("parent")) {
            const tag = this._tag_list.get_unique_tag("parent") as MetaTag;

            if (tag.is_add) {
                $("#post_parent_id").val(tag.value);
            } else {
                $("#post_parent_id").val("");
            }
        } else {
            if ($("#post_parent_id").val()) {
                $("#post_parent_id").val("");
            }
        }

        // Finalize update
        const submit_btn = $("#form input[type='submit']");

        const can_submit = $("#awoo-override-check").is(":checked") || this._can_submit();
        submit_btn.prop("disabled", !can_submit);
    }

    private _can_submit(): boolean {
        this._error_list.clear();
        $(".awoo-tag-error").removeClass("awoo-tag-error");

        /// Some basics
        if ($(".upload-pixel-perfect-duplicate-warning").length > 0) {
            this._error_list.add("Pixel-perfect duplicate");
        }
        ///

        /// Has rating
        // Tagging rating:g etc. checks the button so this checks for that too
        if ($("input[name='post[rating]']:checked").length === 0) {
            this._error_list.add("No rating");
        }
        ///

        /// Has tags at all
        if (this._tag_list.normal_tag_count === 0) {
            this._error_list.add("No tags");
        }
        ///

        const deprecated = $("#awoo-tag-list > ul:not([data-tag-type='unknown']) > li[data-is-deprecated='true']")
                                .map((_, e) => e.dataset.key).get();

        if (deprecated.length > 0) {
            this._error_list.add(`Deprecated: ${deprecated.join(", ")}`);
        }

        // Unknown tags are never marked as deprecated, so no dupes here
        const unknown = $("#awoo-tag-list > ul[data-tag-type='unknown'] > li").map((_, e) => e.dataset.key).get();

        if (unknown.length > 0) {
            this._error_list.add(`Unknown: ${unknown.join(", ")}`);
        }

        // A bit easier to manipulate
        const tags = new Set(this._tag_list.tag_names);

        /// No artist tag if required
        if (this._tag_list.count_for_category("artist") === 0) {
            if (!tags.has("artist_request") && !tags.has("official_art")) {

                this._error_list.add("No artist");
            }
        }
        ///

        /// No copyright tags
        if (this._tag_list.count_for_category("copyright") === 0 && !tags.has("copyright_request")) {
            this._error_list.add("No copyright");
        }
        ///

        /// No charcounters
        const is_char_counter = (t: string) => GIRL_CHARCOUNTERS.has(t) || BOY_CHARCOUNTERS.has(t) || OTHER_CHARCOUNTERS.has(t);
        if (!tags.has("no_humans") && [...tags].filter(is_char_counter).length === 0) {
            this._error_list.add("No charcounters");
        }
        ///

        /// No mutually exclusive tags
        // Everyhing within a group is mutually exclusive
        let i = 0;
        for (const group of MUTUALLY_EXCLUSIVE) {
            ++i;

            // Individual tags and groups of tags can be mutually exclusive
            const matches: (string | string[])[] = [];

            for (const item of group) {
                if (typeof item === "string") {
                    // A single tag
                    if (tags.has(item)) {
                        matches.push(item);
                    }
                } else {
                    const submatches = [...tags].filter(t => item.includes(t));

                    if (submatches.length > 0) {
                        matches.push(submatches);
                    }
                }
            }

            if (matches.length > 1) {
                const flat_matches = matches.flat();
                
                this._error_list.add(`Conflicting: ${flat_matches.sort().join(", ")}`);

                flat_matches.forEach(tag => {
                    $(`#awoo-tag-list > ul > li[data-key='${tag}']`).addClass("awoo-tag-error");
                });
            }
        }
    
        /// No commentary tags despite being applicable
        if (!tags.has("commentary") && !tags.has("commentary_request") && !tags.has("untranslatable_commentary") && !tags.has("partial_commentary")
            && ($("#post_artist_commentary_original_title,#artist_commentary_original_title,#awoo-commentary-title").val() || $("#post_artist_commentary_original_description,#artist_commentary_original_description,#awoo-commentary-description").val())) {
        
            const title = $("#post_artist_commentary_original_title,#artist_commentary_original_title,#awoo-commentary-title").val() as string;
            const body = $("#post_artist_commentary_original_description,#artist_commentary_original_description,#awoo-commentary-description").val() as string;

            const commentary = title + ((title.length > 0 && body.length > 0) ? "\\n" : "") + body;

            this._error_list.add(`No commentary tags: "${commentary.slice(0, 10)}${commentary.length > 10 ? "..." : ""}"`);
        }

        if (($("#post_translated_commentary_title").val() || $("#post_translated_commentary_desc").val())
            && !tags.has("commentary") && !tags.has("partial_commentary")) {
            
            this._error_list.add("No (partial) commentary tag");
        }
        ///

        /// Commentary despite there being none
        // TODO: Handle specific *_commentary tags
        if (!($("#post_artist_commentary_original_title,#artist_commentary_original_title,#awoo-commentary-title").val() || $("#post_artist_commentary_original_description,#artist_commentary_original_description,#awoo-commentary-description").val())
            && (tags.has("commentary") || tags.has("commentary_request") || tags.has("partial_commentary"))) {

            const which: string[] = [];

            if (tags.has("commentary")) which.push("commentary");
            if (tags.has("commentary_request")) which.push("commentary_request");
            if (tags.has("partial_commentary")) which.push("partial_commentary");

            this._error_list.add(`Unneeded commentary tags: ${which.join(", ")}`);
        }
        ///

        return this._error_list.length === 0;
    }

    private async _commentary_changed(): Promise<void> {
        const source_title = $("#post_artist_commentary_original_title").val() as string;
        const source_description = $("#post_artist_commentary_original_description").val() as string;

        /* Check for hashtag-only */
        let hashtag_only = true;

        if (source_title || !source_description) {
            hashtag_only = false;
        }

        if (hashtag_only) {
            const res: string = await $.ajax("/dtext_preview", {
                method: "POST",
                dataType: "html",
                data: {
                    body: source_description,
                    disable_mentions: true,
                    media_embeds: false
                }
            });

            const html = $(`<div>${res}</div>`);

            const walker = document.createTreeWalker(html[0], NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_ALL, (node: Node) => {
                if (node_is_html(node)) {
                    if (node.tagName === "A" && node.innerText[0] === "#") {
                        /* Skip hashtag links */
                        return NodeFilter.FILTER_REJECT;
                    }
                }

                return NodeFilter.FILTER_ACCEPT;
            });


            while (walker.nextNode()) {
                const node = walker.currentNode as HTMLElement | Text;
                if (!node_is_html(node)) {
                    if (node.wholeText.trim()) {
                        /* Non-hashtag text */
                        hashtag_only = false;
                        break;
                    }
                }
            }
        }

        const commentary_tags = [
            "commentary",
            "untranslatable_commentary"
        ];

        logger.info("Hashtag-only:", hashtag_only, `"${source_title}"`, `"${source_description}"`);

        if (hashtag_only) {
            commentary_tags.forEach(tag => this._apply_tag(tag));
        } else {
            commentary_tags.forEach(tag => this._tag_list.remove_tag(Tag.parse_tag(tag)!));
        }

        this.tag_list_updated();
    }

    private _add_to_history(tag: Tag) {
        this._history.push(tag);
    }

    private _try_undo(select: boolean): Tag | null {
        const prev = this._history.pop();
        if (!prev) {
            return null;
        }

        // Remove & edit
        // Tag removals are "edited" as normal tags,
        // so you can easily add them back
        this._tag_list.remove_tag(prev);
        this._tag_box.input.value = prev.display_name();

        if (select) {
            this._tag_box.input.select();
        }

        return prev;
    }
}

customElements.define("better-tag-box", BetterTagBox);

export default class BetterTagBoxFeature extends Feature {
    static {
        this.register("BetterTagBox", this, "Tag box overhaul with tag checking");
    }

    public enable() {
        logger.info("Enabling");

        $("#post_tag_string").parent()
            .addClass("flex flex-col gap-2")
            .append(mount(<better-tag-box class="flex flex-col gap-2" id="awoo-tag-box" />));
        
    }

    public disable() {
        logger.info("Disabling");
    }
}
