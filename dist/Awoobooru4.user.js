// ==UserScript==
// @name        Awoobooru 4
// @namespace   https://github.com/TypeA2/booru-scripts
// @match       *://*.donmai.us/*
// @match       *://cos.lycore.co/*
// @version     4.2.6
// @author      TypeA2
// @description Various utilities to make life easier
// @require     https://cdn.jsdelivr.net/npm/@violentmonkey/dom@2
// @require     https://cdn.jsdelivr.net/npm/panzoom@9.4.3/dist/panzoom.min.js
// @downloadURL https://github.com/TypeA2/booru-scripts/raw/refs/heads/master/dist/Awoobooru4.user.js
// @updateURL   https://github.com/TypeA2/booru-scripts/raw/refs/heads/master/dist/Awoobooru4.user.js
// @run-at      document-end
// @grant       GM.xmlHttpRequest
// @grant       GM_addStyle
// @grant       GM_getValue
// @grant       GM_registerMenuCommand
// @grant       GM_setValue
// ==/UserScript==

(function(){'use strict';var css_248z$2 = "#awoo-tag-box{width:100%}[data-autocomplete-is-deprecated=true]>div>a{color:var(--low-post-count-color)!important;text-decoration:line-through}#awoo-tag-list{max-width:100%}#awoo-tag-list>ul{margin-top:0}#awoo-tag-list svg.icon{fill:var(--link-color)}#awoo-tag-box>:has(>div.card>ul):not(:has(ul>li)){display:none}.awoo-tag{margin:1px}.awoo-tag a{fill:var(--link-color)}#awoo-error-list .awoo-tag-error{padding:.2em}#awoo-error-list .awoo-tag-error:not(:last-child){border-bottom:1px solid var(--form-input-border-color)}#awoo-error-list,#awoo-tag-list>ul>li.awoo-tag-error,#awoo-tag-list>ul>li[data-is-deprecated=true],#awoo-tag-list>ul[data-tag-type=unknown] li[data-status=checked]{background-color:var(--notice-error-background)!important}#awoo-copy-controls{display:block}#awoo-override-check-container{margin-bottom:0!important;margin-left:.5em}#awoo-commentary-dummy{display:none}#awoo-settings div.input{margin-bottom:1em}#awoo-settings div.input .hint{display:inline-block;padding-left:1em}";class Logger {
  log(func, ...args) {
    func.apply(null, [`[${this.instance_name}]`, ...args]);
  }
  debug(...args) {
    this.log(console.debug, ...args);
  }
  info(...args) {
    this.log(console.info, ...args);
  }
  warn(...args) {
    this.log(console.warn, ...args);
  }
  error(...args) {
    this.log(console.error, ...args);
  }
  constructor(name) {
    this.instance_name = name;
  }
}var _PageManager;
let Page = /*#__PURE__*/function (Page) {
  Page[Page["UploadSingle"] = 0] = "UploadSingle";
  Page[Page["UploadMultiple"] = 1] = "UploadMultiple";
  Page[Page["ViewPost"] = 2] = "ViewPost";
  Page[Page["ViewMediaAsset"] = 3] = "ViewMediaAsset";
  Page[Page["UserFeedbacks"] = 4] = "UserFeedbacks";
  Page[Page["ViewUser"] = 5] = "ViewUser";
  Page[Page["ViewArtist"] = 6] = "ViewArtist";
  return Page;
}({});
const page_conditions = [[/^\/uploads\/\d+$/, Page.UploadSingle], [/^\/uploads\/\d+\/assets\/\d+$/, Page.UploadSingle], [path => path === "/posts" && $(".upload-image-container").length > 0, Page.UploadSingle], [/^\/uploads\/\d+\/assets$/, Page.UploadMultiple], [/^\/posts\/\d+$/, Page.ViewPost], [/^\/media_assets\/\d+$/, Page.ViewMediaAsset], [/^\/user_feedbacks$/, Page.UserFeedbacks], [/^\/users\/\d+$/, Page.ViewUser], [/^\/profile$/, Page.ViewUser], [/^\/artists\/\d+$/, Page.ViewArtist]];
class PageManager {
  static current_page() {
    return this._page;
  }
  static is_danbooru() {
    return document.location.host.endsWith("donmai.us");
  }
}
_PageManager = PageManager;
(() => {
  const path = location.pathname;
  for (const [match, page] of page_conditions) {
    if (match instanceof RegExp && path.match(match)) {
      _PageManager._page = page;
      break;
    } else if (typeof match === "function" && match(path)) {
      _PageManager._page = page;
      break;
    }
  }
})();function mount(vnode) {
  if ((vnode == null ? void 0 : vnode.vtype) === 1) {
    const {
      type,
      props
    } = vnode;
    if (type === "template") {
      /* Special handling for template so children are handled correctly */
      const child = props.children;
      props.children = undefined;
      const mounted = VM.hm("template", props, null);
      mounted.innerHTML = child.outerHTML;
      return mounted;
    }
  }
  return VM.mountDom(vnode);
}mount(VM.h("svg", {
  class: "icon svg-icon animate-spin",
  viewBox: "0 0 512 512"
}, VM.h("path", {
  fill: "currentColor",
  d: "M304 48c0-26.5-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48s48-21.5 48-48zm0 416c0-26.5-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48s48-21.5 48-48zM48 304c26.5 0 48-21.5 48-48s-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48zm464-48c0-26.5-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48s48-21.5 48-48zM142.9 437c18.7-18.7 18.7-49.1 0-67.9s-49.1-18.7-67.9 0s-18.7 49.1 0 67.9s49.1 18.7 67.9 0zm0-294.2c18.7-18.7 18.7-49.1 0-67.9S93.7 56.2 75 75s-18.7 49.1 0 67.9s49.1 18.7 67.9 0zM369.1 437c18.7 18.7 49.1 18.7 67.9 0s18.7-49.1 0-67.9s-49.1-18.7-67.9 0s-18.7 49.1 0 67.9z"
})));
mount(VM.h("svg", {
  class: "icon svg-icon",
  viewBox: "0 0 512 512"
}, VM.h("path", {
  fill: "currentColor",
  xmlns: "http://www.w3.org/2000/svg",
  d: "M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z"
})));
const CLOSE = mount(VM.h("svg", {
  class: "icon svg-icon",
  viewBox: "0 0 320 512"
}, VM.h("path", {
  fill: "currentColor",
  xmlns: "http://www.w3.org/2000/svg",
  d: "M310.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 210.7 54.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L114.7 256 9.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 301.3 265.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L205.3 256 310.6 150.6z"
})));
const EDIT = mount(VM.h("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  class: "icon svg-icon"
}, VM.h("path", {
  d: "M441 58.9L453.1 71c9.4 9.4 9.4 24.6 0 33.9L424 134.1 377.9 88 407 58.9c9.4-9.4 24.6-9.4 33.9 0zM209.8 256.2L344 121.9 390.1 168 255.8 302.2c-2.9 2.9-6.5 5-10.4 6.1l-58.5 16.7 16.7-58.5c1.1-3.9 3.2-7.5 6.1-10.4zM373.1 25L175.8 222.2c-8.7 8.7-15 19.4-18.3 31.1l-28.6 100c-2.4 8.4-.1 17.4 6.1 23.6s15.2 8.5 23.6 6.1l100-28.6c11.8-3.4 22.5-9.7 31.1-18.3L487 138.9c28.1-28.1 28.1-73.7 0-101.8L474.9 25C446.8-3.1 401.2-3.1 373.1 25zM88 64C39.4 64 0 103.4 0 152L0 424c0 48.6 39.4 88 88 88l272 0c48.6 0 88-39.4 88-88l0-112c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 112c0 22.1-17.9 40-40 40L88 464c-22.1 0-40-17.9-40-40l0-272c0-22.1 17.9-40 40-40l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24L88 64z"
})));
const DELETE = mount(VM.h("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 384 512",
  class: "icon svg-icon"
}, VM.h("path", {
  d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"
})));// Because it's hidden and this is easier

function make_dialog(title, body) {
  const dialog = mount(VM.h("dialog", {
    class: "dialog-component flex-col p-0 rounded shadow-lg"
  }, VM.h("div", {
    class: "dialog-titlebar flex items-center justify-between gap-1 font-bold"
  }, VM.h("span", {
    class: "dialog-title truncate leading-normal"
  }, title), VM.h("button", {
    type: "button",
    class: "dialog-close-button flex flex-none items-center"
  }, $(CLOSE).clone().addClass("h-4 close-icon").get())), VM.h("div", {
    class: "dialog-content flex-auto thin-scrollbar overflow-auto px-3 py-2"
  }, body), VM.h("div", {
    class: "dialog-resize-handle"
  })));
  return new Danbooru.Dialog(dialog);
}
Danbooru.Dialog.prototype.close = function () {
  Danbooru.Dialog.close(this.dialog);
  this.dialog.remove();
};var _Options;
const logger$6 = new Logger("Options");
class Options {
  static get_value(key) {
    return JSON.parse(localStorage.getItem(key) || "null");
  }
  static set_value(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  static storage_change(e) {
    var _e$key;
    /* Not for us */
    if (!((_e$key = e.key) != null && _e$key.startsWith("awoo."))) {
      return;
    }
    const old_val = JSON.parse(e.oldValue);
    const new_val = JSON.parse(e.newValue);
    const enabled_match = e.key.match(/awoo\.([a-zA-Z]+).enabled/);
    if (enabled_match) {
      if (new_val === true && old_val !== true) {
        var _this$features$enable;
        (_this$features$enable = this.features[enabled_match[0]].instance) == null || _this$features$enable.enable();
      } else {
        var _this$features$enable2;
        (_this$features$enable2 = this.features[enabled_match[0]].instance) == null || _this$features$enable2.disable();
      }
    } else {
      logger$6.warn(`Ignoring update for ${e.key} (newValue: ${e.newValue})`);
    }
  }
  static register_feature(type) {
    if (type.name in this.features) {
      throw new Error(`Feature already registered: ${type.name}`);
    }
    this.features[type.name] = {
      feature: type,
      instance: null
    };
    logger$6.info("Registered", type.name);
  }
  static enable(features) {
    for (const feature of features) {
      if (!(feature.name in this.features)) {
        throw new Error(`Unregistered feature: ${feature.name}`);
      }

      // It's derived, trust me bro
      // @ts-expect-error It's not an abstract class here
      const instance = new feature();
      this.features[feature.name].instance = instance;
      const key = `awoo.${feature.name}.enabled`;
      switch (this.get_value(key)) {
        // Previously disabled
        case false:
          break;
        case null:
          this.set_value(key, true);
        /* Default to enabled */

        /* fallthrough */

        case true:
          instance.enable();
          break;
      }
    }
  }
  static _make_menu() {
    const tabs = mount(VM.h("div", {
      class: "tab-list thin-x-scrollbar"
    }));
    tabs.appendChild(this._make_tab("General", 0, "active-tab"));
    const panels = mount(VM.h("div", {
      class: "tab-panels"
    }));
    panels.appendChild(this._make_general_panel());

    // All registered features, not just active ones
    Object.values(this.features).forEach((r, i) => {
      tabs.appendChild(this._make_tab(r.feature.name, i + 1));
      panels.appendChild(this._make_panel(i + 1));
    });
    const panel = mount(VM.h("div", {
      id: "awoo-settings",
      class: "tab-panel-component horizontal-tab-panel",
      "x-data": "{ active: 0 }"
    }, tabs, panels));
    return panel;
  }
  static _make_tab(title, idx, class_list = "") {
    const res = mount(VM.h("a", {
      class: `tab ${class_list}`,
      href: "#"
    }, title));
    res.setAttribute("x-bind:class", `{ 'active-tab': active === ${idx} }`);
    res.setAttribute("x-on:click.prevent", `active = ${idx}`);
    return res;
  }
  static _make_panel(idx, class_list = "") {
    const res = mount(VM.h("div", {
      class: `tab-panel ${class_list}`
    }));
    res.setAttribute("x-bind:class", `{ 'active-tab': active === ${idx} }`);
    return res;
  }
  static _make_general_panel() {
    const panel = this._make_panel(0, "active-tab");
    const form = mount(VM.h("form", {
      class: "simple_form"
    }));
    Object.values(this.features).forEach((r, i) => {
      const name = r.feature.name;
      form.appendChild(this._make_toggle(name.endsWith("Feature") ? name.substring(0, name.length - 7) : name, r.feature.hint));
    });
    panel.appendChild(form);
    return panel;
  }
  static _make_toggle(caption, hint) {
    return mount(VM.h("div", {
      class: "input stacked-input boolean"
    }, VM.h("label", {
      class: "boolean"
    }, caption), VM.h("input", {
      class: "toggle-switch boolean",
      type: "checkbox"
    }), VM.h("span", {
      class: "hint fineprint"
    }, hint)));
  }
}
_Options = Options;
Options.features = {};
Options._menu = null;
(() => {
  window.addEventListener("storage", _Options.storage_change);
  const options_button = mount(VM.h("a", {
    id: "awoobooru-options",
    class: "py-1.5 px-3",
    href: "#"
  }, "Awoobooru"));
  $(options_button).on("click", e => {
    e.preventDefault();

    // Persist menu state
    if (!_Options._menu) {
      _Options._menu = mount(_Options._make_menu());
    }
    make_dialog("Awoobooru settings", _Options._menu).open();
  });

  // $(options_button).insertBefore("#nav-more");
})();class Feature {
  get name() {
    return Feature.class_name;
  }
  static get name() {
    return this.class_name;
  }
  static get hint() {
    return this.usage_hint;
  }
  static register(name, type, usage_hint = "") {
    type.class_name = name;
    type.usage_hint = usage_hint;
    Options.register_feature(this);
  }
}/* https://github.com/danbooru/danbooru/blob/a9593dda98db89576278defc06eb20650faa784d/app/logical/tag_category.rb#L16 */
const PREFIX_TO_CATEGORY = {
  gen: "general",
  general: "general",
  art: "artist",
  artist: "artist",
  co: "copyright",
  copy: "copyright",
  copyright: "copyright",
  ch: "character",
  char: "character",
  character: "character",
  meta: "meta"
};
const SHORT_PREFIX = {
  general: "gen",
  artist: "art",
  copyright: "copy",
  character: "char",
  meta: "meta"
};
const NormalTagCategories = ["artist", "copyright", "character", "general", "meta"];
const MetaTagCategories = ["rating", "parent", "child", "source", "pool", "newpool", "locked", "fav", "favgroup", "upvote", "downvote"];
const TagPrefixes = [...NormalTagCategories, ...MetaTagCategories, ...Object.values(SHORT_PREFIX)];
const CATEGORY_TO_NAME = {
  "0": "general",
  "1": "artist",
  "3": "copyright",
  "4": "character",
  "5": "meta",
  "-1": "unknown"
};
const CATEGORY_TO_ID = {
  general: 0,
  artist: 1,
  copyright: 3,
  character: 4,
  meta: 5,
  unknown: -1
};
const DISPLAY_ORDER = ["artist", "copyright", "character", "general", "meta", "meta-meta", "unknown"];
function sanitize_tag_string(tags) {
  return tags.split(/([\s\n])/).map(tag => tag.toLowerCase()).filter(s => /\S/.test(s)).sort();
}
const PARENT_CHILD_TEXT_ARGS = ["active", "any", "appealed", "banned", "deleted", "flagged", "modqueue", "none", "pending", "unmoderated"];
class Tag {
  static register(tag, type, deprecated) {
    if (!this._registry.has(tag)) {
      this._registry.set(tag, new NormalTag(tag, CATEGORY_TO_NAME[type], deprecated, false, false));
    }
  }
  static registered(tag) {
    return this._registry.has(tag);
  }
  static safe_recall(tag) {
    if (!this._registry.has(tag)) {
      return {
        category: "unknown",
        deprecated: false
      };
    }
    const res = this._registry.get(tag);
    return {
      category: res.category,
      deprecated: res.is_deprecated
    };
  }

  /* Is this tag being added or removed */

  constructor(is_add) {
    this._is_add = is_add;
  }
  get is_add() {
    return this._is_add;
  }
  toString() {
    return this.display_name();
  }

  // Metatags like parent, rating, locked may only appear once
  // Otherwise this is equivalent to the tag name

  // Normal tags get removed outright, but some metatags are displayed
  // as "removed" in the tag list
  // TODO: Really true?

  // How this tag appears in the complete tag string
  // So with `-` if negated, and with a category prefix if new

  // How this tag would be searched for in a normal tag search

  // Which classes to add to the tag's displaying element

  static parse_tag(tag) {
    if (tag instanceof Tag) {
      return tag;
    }
    const is_add = tag[0] !== "-";
    const raw_tag = is_add ? tag : tag.slice(1);

    /* Abbreviated tag, to be resolved later */
    if (raw_tag[0] === "/") ; else if (raw_tag.indexOf(":") > 1 && TagPrefixes.includes(raw_tag.split(":", 1)[0])) {
      const [prefix, name] = raw_tag.split(":", 2);
      if (prefix in PREFIX_TO_CATEGORY) {
        /* Tag with explicit category */
        // Return as normal if the explicit category is the same as the existing category
        const prefix_category = PREFIX_TO_CATEGORY[prefix];
        const {
          category,
          deprecated
        } = Tag.safe_recall(name);
        if (category === prefix_category) {
          return new NormalTag(name, category, deprecated, false, is_add);
        } else {
          // TODO: can technically be deprecated, but then the tagger is an idiot
          return new NormalTag(name, prefix_category, false, true, is_add);
        }
      } else if (MetaTagCategories.includes(prefix)) {
        /**
         * A few considerations:
         * * `rating` cannot be negated
         * * `parent` is handled locally (TODO: maybe don't do this?)
         * * All other negated metatags are passed through as-is
         */
        switch (prefix) {
          case "rating":
            if (!is_add || !"gsqe".includes(name[0])) {
              return null;
            }
            break;
          case "parent":
          case "child":
            if (!/^\d+$/.test(name) && !PARENT_CHILD_TEXT_ARGS.includes(name)) {
              return null;
            }
            break;
        }
        return new MetaTag(prefix, prefix === "rating" ? name[0] : name, is_add);
      }
      return null;
    }
    const {
      category,
      deprecated
    } = Tag.safe_recall(raw_tag);
    return new NormalTag(raw_tag, category, deprecated, false, is_add);
  }
}
Tag._registry = new Map();

/* Any normal tag, new or not */
class NormalTag extends Tag {
  constructor(tag_name, tag_category, is_deprecated, is_new, is_add) {
    super(is_add);
    this._tag_name = tag_name;
    this._tag_category = tag_category;
    this._is_deprecated = is_deprecated;
    this.is_new = is_new;
  }
  get category() {
    return this._tag_category;
  }
  get category_id() {
    return CATEGORY_TO_ID[this._tag_category];
  }
  get is_deprecated() {
    return this._is_deprecated;
  }
  unique_name() {
    return this._tag_name;
  }
  display_name() {
    return this._tag_name;
  }
  tag_string() {
    let res = this.is_add ? "" : "-";
    if (this.is_new && this._tag_category !== "unknown") {
      res += this._tag_category + ":";
    }
    return res + this._tag_name;
  }
  search_string() {
    return this._tag_name;
  }
  class_string() {
    if (this._is_deprecated || this.is_new && this._tag_category === "unknown") {
      return "awoo-tag-error";
    }
    return "";
  }
}

/* Any meta tag, these do special things */
class MetaTag extends Tag {
  /* Metatags are a key/value pair */

  constructor(key, value, is_add) {
    super(is_add);
    this._key = key;
    this._value = value;
  }
  get key() {
    return this._key;
  }
  get value() {
    return this._value;
  }
  unique_name() {
    switch (this._key) {
      /* These may have only 1 instance */
      case "parent":
      case "locked":
      case "rating":
        return this._key;
    }

    /* Intentionally ignore `is_add` */
    return `${this._key}:${this._value}`;
  }
  display_name() {
    return `${this.is_add ? "" : "-"}${this._key}:${this._value}`;
  }
  tag_string() {
    if (this.is_add) {
      return `${this._key}:${this._value}`;
    } else {
      return `-${this._key}:${this._value}`;
    }
  }
  search_string() {
    return `${this._key}:${this._value}`;
  }
  class_string() {
    return "awoo-tag-meta-tag";
  }
}const DEFAULT_REPLACEMENTS = [{
  type: "regex",
  search: "(?<=.+[_|-])shrit",
  replace: "shirt"
}, {
  type: "regex",
  search: "(?<!t)-(?=shirt)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+[_|-])skrit",
  replace: "skirt"
}, {
  type: "regex",
  search: "(?<!half)-(?=skirt)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+[_|-])naisl",
  replace: "nails"
}, {
  type: "regex",
  search: "(?<=.+)-(?=nails)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=sweater)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+[_|-])shrots",
  replace: "shorts"
}, {
  type: "regex",
  search: "(?<=.+)-(?=shorts)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=eyes)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=hair)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=dress)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=jacket)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=ribbon)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=hat)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=necktie)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=(.+){2,})-(?=bow)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=brooch)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=belt)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=cardigan)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=corset)",
  replace: "_"
}, {
  type: "regex",
  search: "(?<=.+)-(?=coat)",
  replace: "_"
}, {
  type: "regex",
  search: "colalred(?=[_|-].+)",
  replace: "collared"
}, {
  type: "regex",
  search: "(?<=.+[_|-])haiar",
  replace: "hair"
}, {
  type: "regex",
  search: "(?<=.+[_|-])hairl",
  replace: "hair"
}, {
  type: "regex",
  search: "(?<=.+[_|-])eyesl",
  replace: "eyes"
}, {
  type: "regex",
  search: "(?<=.+[_|-])eys",
  replace: "eyes"
}, {
  type: "regex",
  search: "(?<=.+[_|-])flwoer",
  replace: "flower"
}, {
  type: "regex",
  search: "(?<=.+[_|-])choekr",
  replace: "choker"
}, {
  type: "regex",
  search: "(?<=.+[_|-])ribobn",
  replace: "ribbon"
}, {
  type: "regex",
  search: "blakc(?=[_|-].+)",
  replace: "black"
}, {
  type: "simple",
  search: "outdoros",
  replace: "outdoors"
}, {
  type: "simple",
  search: "colalred_shirt",
  replace: "collared_shirt"
}, {
  type: "simple",
  search: "earrinsg",
  replace: "earrings"
}, {
  type: "simple",
  search: "sweatdorp",
  replace: "sweatdrop"
}, {
  type: "simple",
  search: "tongue-out",
  replace: "tongue_out"
}, {
  type: "simple",
  search: "character-name",
  replace: "character_name"
}, {
  type: "simple",
  search: "thigh-strap",
  replace: "thigh_strap"
}, {
  type: "simple",
  search: "anger-vein",
  replace: "anger_vein"
}, {
  type: "simple",
  search: "bleu_eyes",
  replace: "blue_eyes"
}, {
  type: "simple",
  search: "hicket",
  replace: "hickey"
}, {
  type: "simple",
  search: "colared_shirt",
  replace: "collared_shirt"
}, {
  type: "simple",
  search: "lbush",
  replace: "blush"
}, {
  type: "simple",
  search: "cat_eras",
  replace: "cat_ears"
}, {
  type: "simple",
  search: "ponytial",
  replace: "ponytail"
}, {
  type: "simple",
  search: "sidelocsk",
  replace: "sidelocks"
}, {
  type: "simple",
  search: "film-grain",
  replace: "film_grain"
}, {
  type: "simple",
  search: "holding_phoen",
  replace: "holding_phone"
}];
class Autocorrect {
  static correct_tag(tag) {
    for (const {
      type,
      search,
      replace
    } of DEFAULT_REPLACEMENTS) {
      switch (type) {
        case "simple":
          {
            if (tag === search) {
              return [replace, true];
            }
            break;
          }
        case "regex":
          {
            const regex = new RegExp(search, "i");
            if (regex.test(tag)) {
              return [tag.replace(regex, replace), true];
            }
            break;
          }
      }
    }
    return [tag, false];
  }
}class ErrorList extends HTMLElement {
  constructor(btb) {
    super();
    this._initialized = false;
    this._btb = btb;
  }
  connectedCallback() {
    if (this._initialized) {
      return;
    }
    this._initialized = true;
    this._list = mount(VM.h("ul", null));
    this.appendChild(mount(VM.h("div", {
      id: "awoo-error-list",
      class: "p-2 h-fit space-y-1 card"
    }, this._list)));
  }
  clear() {
    $(this._list).children().remove();
  }
  add(msg) {
    this._list.appendChild(mount(VM.h("li", {
      class: "awoo-tag-error"
    }, msg)));
  }
  get length() {
    return this._list.children.length;
  }
}
customElements.define("btb-error-list", ErrorList);const logger$5 = new Logger("TagList");
const RESOLVE_DELAY = 500;
class TagList extends HTMLElement {
  constructor(btb) {
    super();
    this._initialized = false;
    this._list_elements = new Map();
    this._tags = {};
    this._btb = btb;
  }
  connectedCallback() {
    if (this._initialized) {
      return;
    }
    this._initialized = true;
    const list_container = mount(VM.h("div", {
      id: "awoo-tag-list",
      class: "p-2 h-fit space-y-1 card"
    }));
    for (const segment of DISPLAY_ORDER) {
      const el = mount(VM.h("ul", {
        "data-tag-type": segment
      }));
      this._list_elements.set(segment, el);
      list_container.appendChild(el);
    }
    this.appendChild(list_container);
    setInterval(this._resolve_pending.bind(this), RESOLVE_DELAY);
  }
  get tag_string() {
    return this.tag_names.join(" ");
  }
  set tag_string(value) {
    logger$5.info("Set to", this.tag_string);
    this.clear();
    sanitize_tag_string(value).map(t => this.apply_tag(Tag.parse_tag(t)));
  }
  get tag_names() {
    return Object.values(this._tags).map(t => t.tag_string());
  }
  get length() {
    return Object.keys(this._tags).length;
  }
  get normal_tag_count() {
    return Object.values(this._tags).reduce((i, tag) => tag instanceof NormalTag ? i + 1 : i, 0);
  }
  count_for_category(category) {
    return this._list_elements.get(category).children.length;
  }
  apply_tag(tag) {
    logger$5.info("Applying", tag);
    tag = Tag.parse_tag(tag);

    // Metatags are handled separately
    if (tag instanceof MetaTag) {
      switch (tag.unique_name()) {
        case "parent":
          {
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
  apply_tags(tag_string) {
    sanitize_tag_string(tag_string).map(t => this.apply_tag(Tag.parse_tag(t)));
  }
  toggle_tag(tag) {
    if (this.has_tag(tag)) {
      this.remove_tag(tag);
    } else {
      this._store_tag(tag);
    }
  }
  remove_tag(tag) {
    delete this._tags[tag.unique_name()];
    this._hide_tag(tag);
    this._btb.tag_list_updated();
  }
  clear() {
    this._tags = {};
    this._list_elements.forEach(el => el.replaceChildren());
  }
  rebuild() {
    // Re-parse everything from text
    // This is technically dog slow, but we're only ever
    // dealing with a few hundred tags at most so whatever
    this.tag_string = this.tag_string;
  }
  _store_tag(tag) {
    const had_tag = this.has_tag(tag);
    this._tags[tag.unique_name()] = tag;
    if (had_tag) {
      logger$5.info("Updating to", this._make_list_element(tag));
      this._update_tag(tag);
    } else {
      this._show_tag(tag);
    }
    this._btb.tag_list_updated();
  }
  has_tag(tag) {
    if (tag instanceof Tag) {
      return Object.prototype.hasOwnProperty.call(this._tags, tag.unique_name());
    } else {
      return this.has_unique_tag(tag);
    }
  }
  has_unique_tag(tag) {
    return Object.prototype.hasOwnProperty.call(this._tags, tag);
  }
  get_unique_tag(tag) {
    return this._tags[tag];
  }
  _show_tag(tag) {
    const sublist = tag instanceof NormalTag ? this._list_elements.get(tag.category) : this._list_elements.get("meta-meta");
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
  _make_list_element(tag) {
    const res = mount(VM.h("li", {
      class: "awoo-tag-list-tag"
    }));
    res.dataset.key = tag.unique_name();
    res.dataset.isDeprecated = (tag instanceof NormalTag && tag.is_deprecated).toString();
    if (tag instanceof NormalTag && tag.category === "unknown") {
      res.dataset.status = "pending";
    }
    const link = mount(VM.h("a", {
      target: "_blank",
      href: `/posts?tags=${tag.search_string()}`
    }, tag.display_name()));
    if (tag instanceof MetaTag && tag.key === "rating") {
      // Spacing, since these don't have edit icons
      res.appendChild(mount(VM.h("span", null, "\xA0\xA0\xA0\xA0\xA0\xA0\xA0")));
    } else {
      const remove = mount(VM.h("a", {
        href: "#"
      }, DELETE.cloneNode(true)));
      remove.addEventListener("click", e => {
        e.preventDefault();
        this.remove_tag(tag);
      });
      const edit = mount(VM.h("a", {
        href: "#"
      }, EDIT.cloneNode(true)));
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
  _hide_tag(tag) {
    $(this).find(`li[data-key="${tag.unique_name()}"]`).remove();
  }
  _update_tag(tag) {
    $(this).find(`li[data-key="${tag.unique_name()}"]`).replaceWith(this._make_list_element(tag));
  }
  _edit_tag(tag) {
    this.remove_tag(tag);
    const value = tag.display_name();
    const input = this._btb.tag_box.input;
    input.value = value;
    input.select();
    input.setSelectionRange(value.length, value.length);
    $(input).autocomplete("search", value);
  }
  async _resolve_pending() {
    const tags = $("#awoo-tag-list .awoo-tag-list-tag[data-status='pending']").slice(0, 200);
    if (tags.length === 0) {
      return;
    }
    tags.attr("data-status", "processing");
    const request = {
      limit: 200,
      search: {
        name: tags.map((_, e) => e.dataset.key).get(),
        hide_empty: true
      },
      only: "id,name,is_deprecated,category",
      _method: "get"
    };
    logger$5.info("POST /tags.json", request);
    const res = await $.ajax("/tags.json", {
      method: "POST",
      dataType: "json",
      data: request
    });
    res.forEach(tag => {
      Tag.register(tag.name, tag.category.toString(), tag.is_deprecated);
    });
    tags.attr("data-status", "checked");
    if (res.length > 0) {
      this.rebuild();
    }
  }
}
customElements.define("btb-tag-list", TagList);class TagBox extends HTMLElement {
  constructor(btb) {
    super();
    this._initialized = false;
    this._input = mount(VM.h("input", {
      type: "text",
      id: "awoo-tag-box"
    }));
    this._btb = btb;
  }
  connectedCallback() {
    if (this._initialized) {
      return;
    }
    this._initialized = true;
    this.append(this._input);
  }
  get input() {
    return this._input;
  }
  get text() {
    return this._input.value.trim();
  }
  set text(val) {
    this._input.value = val.trim();
  }
  text_reset() {
    const res = this.text;
    this.text = "";
    return res;
  }
}
TagBox.formAssociated = true;
customElements.define("btb-tag-box", TagBox);class EditHistory {
  constructor() {
    this._history = [];
  }
  push(tag) {
    this._history.push(tag);
  }
  pop() {
    return this._history.pop();
  }
}var _BetterTagBoxFeature;
const logger$4 = new Logger("BetterTagBox");
function node_is_html(node) {
  return node.nodeType === Node.ELEMENT_NODE;
}
const GIRL_CHARCOUNTERS = new Set(["1girl", "2girls", "3girls", "4girls", "5girls", "6+girls"]);
const BOY_CHARCOUNTERS = new Set(["1boy", "2boys", "3boys", "4boys", "5boys", "6+boys"]);
const OTHER_CHARCOUNTERS = new Set(["1other", "2others", "3others", "4others", "5others", "6+others"]);
const MUTUALLY_EXCLUSIVE = [[...GIRL_CHARCOUNTERS], [...BOY_CHARCOUNTERS], [...OTHER_CHARCOUNTERS], [["commentary_request", "partial_commentary"], ["commentary", "untranslatable_commentary"]], ["solo", [...GIRL_CHARCOUNTERS.difference(new Set(["1girl"]))]], ["solo", [...BOY_CHARCOUNTERS.difference(new Set(["1boy"]))]], ["solo", [...OTHER_CHARCOUNTERS.difference(new Set(["1other"]))]]];
class BetterTagBox extends HTMLElement {
  constructor(...args) {
    super(...args);
    this._initialized = false;
    this._tag_box = new TagBox(this);
    this._error_list = new ErrorList(this);
    this._tag_list = new TagList(this);
    this._history = new EditHistory();
  }
  get tag_box() {
    return this._tag_box;
  }
  async connectedCallback() {
    if (this._initialized) {
      return;
    }
    this._initialized = true;
    logger$4.info("Initializing on", this);
    const copy_tags = mount(VM.h("a", {
      href: "#"
    }, "Copy tags"));
    copy_tags.addEventListener("click", async e => {
      e.preventDefault();
      await navigator.clipboard.writeText(this._tag_list.tag_string);
      Danbooru.Utility.notice("Tags copied");
      $(copy_tags).trigger("blur");
    });
    const paste_tags = mount(VM.h("a", {
      href: "#"
    }, "Paste tags"));
    paste_tags.addEventListener("click", async e => {
      e.preventDefault();
      this._tag_list.apply_tags(await navigator.clipboard.readText());
      Danbooru.Utility.notice("Tags pasted");
      $(copy_tags).trigger("blur");
    });
    const copy_controls = mount(VM.h("span", {
      id: "awoo-copy-controls"
    }, copy_tags, " | ", paste_tags));
    this.append(this._tag_box, copy_controls, this._error_list, this._tag_list);
    const override_check = mount(VM.h("input", {
      class: "boolean optional toggle-switch",
      type: "checkbox",
      id: "awoo-override-check"
    }));
    $(override_check).on("input", this.tag_list_updated.bind(this));
    $("#form input[type='submit']").after(mount(VM.h("div", {
      class: "input inline-input inline-toggle-switch boolean !m-0",
      id: "awoo-override-check-container"
    }, override_check, VM.h("label", {
      class: "boolean optional",
      for: "awoo-override-check"
    }, "Skip check"))));
    const _this = this;

    // Configure autocomplete
    // https://github.com/danbooru/danbooru/blob/7ee8d101c9e0831568f622f49d6941a8229ba0fc/app/javascript/src/javascripts/autocomplete.js#L18
    $.widget("ui.autocomplete", $.ui.autocomplete, {
      options: {
        delay: 0,
        minLength: 1,
        autoFocus: false,
        classes: {
          "ui-autocomplete": "absolute cursor-pointer max-w-480px max-h-480px text-sm border shadow-lg thin-scrollbar"
        },
        focus: () => false
      },
      _create: function () {
        this.element.on("keydown.Autocomplete.tab", null, "tab", _this._on_autocomplete_tab.bind(_this));
        this._super();
      },
      _renderItem: (list, item) => {
        item.data("ui-autocomplete-item", item);
        return list.append(item);
      }
    });

    // Re-implement autocomplete to have more control
    $(this._tag_box.input).autocomplete({
      select: (e, ui) => {
        e.preventDefault();
        const el = ui.item;
        this._tag_box.text = (el.data("is-negated") ? "-" : "") + el.data("autocomplete-value");
        //this._try_add_tag(this.tag_box);
      },
      source: async (req, res) => {
        res(await this._autocomplete_source(req.term));
      }
    }).on("keydown", this._tag_box_keydown.bind(this));

    // Disable old autocomplete
    try {
      $("#post_tag_string").removeAttr("data-autocomplete").off("selectionchange").autocomplete("destroy");
    } catch (_unused) {
      /* May throw since autocomplete may not be initialized yet, just ignore */
    }
    $("#post_tag_string").data("uiAutocomplete", {
      close: () => {},
      option: () => {}
    });

    // Some UI tweaks for coherency
    $("label[for='post_tag_string']").attr("for", "awoo-tag-box");
    $("#post_tag_string, #post_tag_string + .hint").css("display", "none");
    $("#post_tag_string").on("change", e => {
      this._tag_list.tag_string = e.target.value;
    });
    $(document).off("change.danbooru", ".related-tags input").on("change.danbooru", ".related-tags input", e => this._toggle_tag(e.originalEvent)).off("click.danbooru", ".related-tags .tag-list a");
    Danbooru.RelatedTag.update_selected = _ => this._update_selected_tags();
    Danbooru.RelatedTag.toggle_tag = e => this._toggle_tag(e);

    // We can register a post's current tags
    $("#tag-list li[data-tag-name]").each((_, el) => {
      const tag = el.dataset.tagName;
      const type = el.className.match(/tag-type-(\d)/)[1];
      Tag.register(tag, type, el.dataset.isDeprecated === "true");
    });

    // Update checked tags once they're loaded
    new MutationObserver((_, observer) => {
      if ($("#related-tags-container li a[data-tag-name]").length > 0) {
        this._update_selected_tags();
        $("#related-tags-container li a[data-tag-name]").each((_, el) => {
          const tag = el.dataset.tagName;
          const type = el.className.match(/tag-type-(\d)/)[1];

          // Don't preregister metatags (they sometimes appear)

          if (!tag.includes(":") || !MetaTagCategories.includes(tag.split(":")[0])) {
            Tag.register(tag, type, false);
          }
        });
        this._tag_list.rebuild();

        // observer.disconnect();
      }
    }).observe($("#related-tags-container")[0], {
      childList: true
    });

    // Re-trigger if it's already loaded (probably the case)
    if ($(".related-tags").length > 0) {
      $(document).trigger("danbooru:show-related-tags");
    }

    /* Just intercept all related tags clicks, this results in more consistent behavior */
    $("#related-tags-container").on("click", "a[data-tag-name]", e => this._toggle_tag(e));

    // Parse special metatags we need to work properly

    const initial_tags = sanitize_tag_string($("#post_tag_string").val() || "");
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
      case Page.UploadSingle:
        {
          this._tag_box.input.focus();

          /* Non-web sources don't have source data */
          if ($(".source-data").length > 0) {
            new MutationObserver(_ => this._commentary_changed()).observe($(".post_artist_commentary_original_description .dtext-mirror")[0], {
              childList: true
            });
            $("#post_artist_commentary_original_title").on("change", _ => this._commentary_changed());
          }
          break;
        }
      case Page.ViewPost:
        {
          new MutationObserver(_ => {
            if ($("#edit").is(":visible")) {
              this._tag_box.input.focus();
            }
          }).observe($("#edit")[0], {
            attributes: true,
            attributeFilter: ["style"]
          });

          // Pre-fetch commentary, a SURELY TEMPORARY HACK
          const commentary = await fetch(`/posts/${Danbooru.Utility.meta("post-id")}/artist_commentary.json?only=original_title,original_description`).then(r => r.json());
          const dummy = mount(VM.h("span", {
            id: "awoo-commentary-dummy"
          }, VM.h("textarea", {
            id: "awoo-commentary-title"
          }, commentary.original_title), VM.h("textarea", {
            id: "awoo-commentary-description"
          }, commentary.original_description)));
          $(document.body).append(dummy);
          break;
        }
    }
  }
  _on_autocomplete_tab(e) {
    // TODO: only allow removal of deprecated tags, not addition
    e.preventDefault();
    const input = $(this._tag_box.input);
    const instance = input.autocomplete("instance");
    const menu = instance.menu.element;

    /* Not actually doing autocomplete */
    if (!menu.is(":visible")) {
      logger$4.info("Autocomplete not visible");

      // So just add the current tag string
      this._apply_tag(this._tag_box.text_reset(), true);
      return;
    }

    /* Autocomplete is open but nothing in focus -> select first one */
    const el = menu.has(".ui-state-active").length === 0 ? menu.find(".ui-menu-item").first() : menu.find(".ui-state-active").parent();
    const value = el.data("autocomplete-value");
    const sanitize = s => s.toLowerCase().trim().replaceAll(" ", "_");
    const original_query = sanitize(el.data("original-query"));
    const is_negated = original_query[0] === "-";
    input.autocomplete("close");
    this._apply_tag((is_negated ? "-" : "") + value, true);
    this._tag_box.text = "";
  }
  async _autocomplete_source(query) {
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
      mode: "same-origin"
    });
    const items = $(await res.text()).find("li").toArray().map(e => $(e));
    items.forEach(e => {
      e.data("original-query", query).data("is-negated", is_negated);

      // Register everything since we're getting the data anyway
      Tag.register(e.data("autocomplete-value"), e.data("autocomplete-category"), e.data("autocomplete-is-deprecated"));
    });
    return items;
  }
  _apply_tag(tag, add_to_history = false) {
    var _this$parentElement;
    tag = tag.toLowerCase();
    logger$4.info(`Applying: "${tag}"`);
    if (!tag) {
      return;
    }
    const is_add = tag[0] !== "-";

    /* Don't autocorrect tag removals, this gets in the way of removing typos  */
    if (is_add) {
      [tag] = Autocorrect.correct_tag(tag);
    }

    // const parsed = TagRegistry.parse_tag(is_negated ? tag.slice(1) : tag);
    const parsed = Tag.parse_tag(tag);
    logger$4.info("Adding", tag, parsed);
    if (!parsed) {
      /* Can't parse it, what to do? */
      // this.parentElement?.classList.add("field_with_errors");

      // $(this._tag_box.input).one("input", e => this.parentElement?.classList.remove("field_with_errors"));
      return;
    }
    (_this$parentElement = this.parentElement) == null || _this$parentElement.classList.remove("field_with_errors");
    this._tag_list.apply_tag(parsed);
    if (add_to_history) {
      this._add_to_history(parsed);
    }
    // this.tag_list_updated();
  }
  _tag_box_keydown(e) {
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
        if (e.target.selectionStart === 0) {
          e.preventDefault();
          const input = $(this._tag_box.input);
          const instance = input.autocomplete("instance");
          const menu = instance.menu.element;

          // Don't undo if autocomplete menu is visible and there's text, this feels awkward
          if (menu.is(":visible") && e.target.value.length > 0 || !this._try_undo(e.key === "Backspace")) {
            e.target.value = "";
            input.autocomplete("close");
          }
        }
        break;
    }
  }
  _toggle_tag(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    const tag = $(e.target).closest("li").find("a").data("tag-name");
    logger$4.info("Toggling", tag);
    this._tag_list.toggle_tag(Tag.parse_tag(tag));
    // this.tag_list_updated();
  }
  _update_selected_tags() {
    $(".related-tags li").each((_, el) => {
      const li = $(el);
      const tag_name = li.find("a[data-tag-name]").data("tag-name");
      if (this._tag_list.has_tag(Tag.parse_tag(tag_name))) {
        logger$4.debug("Selecting", li.find("a[data-tag-name]"));
        li.addClass("selected").find("input").prop("checked", true);
      } else {
        li.removeClass("selected").find("input").prop("checked", false);
      }
    });
  }
  tag_list_updated() {
    $("#post_tag_string").val(this._tag_list.tag_string).trigger("input.$");
    this._update_selected_tags();

    // These do things
    if (this._tag_list.has_unique_tag("rating")) {
      const tag = this._tag_list.get_unique_tag("rating");
      const rating = tag.value[0];
      $(`#post_rating_${rating}`).prop("checked", true);
    }
    if (this._tag_list.has_unique_tag("parent")) {
      const tag = this._tag_list.get_unique_tag("parent");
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
  _can_submit() {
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

    const deprecated = $("#awoo-tag-list > ul:not([data-tag-type='unknown']) > li[data-is-deprecated='true']").map((_, e) => e.dataset.key).get();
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
    const is_char_counter = t => GIRL_CHARCOUNTERS.has(t) || BOY_CHARCOUNTERS.has(t) || OTHER_CHARCOUNTERS.has(t);
    if (!tags.has("no_humans") && [...tags].filter(is_char_counter).length === 0) {
      this._error_list.add("No charcounters");
    }
    for (const group of MUTUALLY_EXCLUSIVE) {

      // Individual tags and groups of tags can be mutually exclusive
      const matches = [];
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
    if (!tags.has("commentary") && !tags.has("commentary_request") && !tags.has("untranslatable_commentary") && !tags.has("partial_commentary") && ($("#post_artist_commentary_original_title,#artist_commentary_original_title,#awoo-commentary-title").val() || $("#post_artist_commentary_original_description,#artist_commentary_original_description,#awoo-commentary-description").val())) {
      const title = $("#post_artist_commentary_original_title,#artist_commentary_original_title,#awoo-commentary-title").val();
      const body = $("#post_artist_commentary_original_description,#artist_commentary_original_description,#awoo-commentary-description").val();
      const commentary = title + (title.length > 0 && body.length > 0 ? "\\n" : "") + body;
      this._error_list.add(`No commentary tags: "${commentary.slice(0, 10)}${commentary.length > 10 ? "..." : ""}"`);
    }
    if (($("#post_translated_commentary_title").val() || $("#post_translated_commentary_desc").val()) && !tags.has("commentary") && !tags.has("partial_commentary")) {
      this._error_list.add("No (partial) commentary tag");
    }
    ///

    /// Commentary despite there being none
    // TODO: Handle specific *_commentary tags
    if (!($("#post_artist_commentary_original_title,#artist_commentary_original_title,#awoo-commentary-title").val() || $("#post_artist_commentary_original_description,#artist_commentary_original_description,#awoo-commentary-description").val()) && (tags.has("commentary") || tags.has("commentary_request") || tags.has("partial_commentary"))) {
      const which = [];
      if (tags.has("commentary")) which.push("commentary");
      if (tags.has("commentary_request")) which.push("commentary_request");
      if (tags.has("partial_commentary")) which.push("partial_commentary");
      this._error_list.add(`Unneeded commentary tags: ${which.join(", ")}`);
    }
    ///

    return this._error_list.length === 0;
  }
  async _commentary_changed() {
    const source_title = $("#post_artist_commentary_original_title").val();
    const source_description = $("#post_artist_commentary_original_description").val();

    /* Check for hashtag-only */
    let hashtag_only = true;
    if (source_title || !source_description) {
      hashtag_only = false;
    }
    if (hashtag_only) {
      const res = await $.ajax("/dtext_preview", {
        method: "POST",
        dataType: "html",
        data: {
          body: source_description,
          disable_mentions: true,
          media_embeds: false
        }
      });
      const html = $(`<div>${res}</div>`);
      const walker = document.createTreeWalker(html[0], NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_ALL, node => {
        if (node_is_html(node)) {
          if (node.tagName === "A" && node.innerText[0] === "#") {
            /* Skip hashtag links */
            return NodeFilter.FILTER_REJECT;
          }
        }
        return NodeFilter.FILTER_ACCEPT;
      });
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node_is_html(node)) {
          if (node.wholeText.trim()) {
            /* Non-hashtag text */
            hashtag_only = false;
            break;
          }
        }
      }
    }
    const commentary_tags = ["commentary", "untranslatable_commentary"];
    logger$4.info("Hashtag-only:", hashtag_only, `"${source_title}"`, `"${source_description}"`);
    if (hashtag_only) {
      commentary_tags.forEach(tag => this._apply_tag(tag));
    } else {
      commentary_tags.forEach(tag => this._tag_list.remove_tag(Tag.parse_tag(tag)));
    }
    this.tag_list_updated();
  }
  _add_to_history(tag) {
    this._history.push(tag);
  }
  _try_undo(select) {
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
BetterTagBox.formAssociated = true;
customElements.define("better-tag-box", BetterTagBox);
class BetterTagBoxFeature extends Feature {
  enable() {
    logger$4.info("Enabling");
    $("#post_tag_string").parent().addClass("flex flex-col gap-2").append(mount(VM.h("better-tag-box", {
      class: "flex flex-col gap-2",
      id: "awoo-tag-box"
    })));
  }
  disable() {
    logger$4.info("Disabling");
  }
}
_BetterTagBoxFeature = BetterTagBoxFeature;
_BetterTagBoxFeature.register("BetterTagBox", _BetterTagBoxFeature, "Tag box overhaul with tag checking");function notice(msg) {
  Danbooru.notice($("<span>").append(msg).html());
}var _OneUpFeature;
const logger$3 = new Logger("OneUp");
const DO_NOT_COPY_LIST = ["corrupted_twitter_file", "md5_mismatch", "resolution_mismatch", "bad_id", "bad_link", "bad_source", "resized", "resolution_mismatch", "source_larger", "source_smaller", "duplicate", "pixel-perfect_duplicate", /* Auto-added */
"lowres", "highres", "absurdres", "incredibly_absurdres", "wide_image", "tall_image", "animated_gif", "animated_png", "flash", "video", "ugoira", "exif_rotation", "non-repeating_animation", "sound", "non-web_source"];
class OneUpFeature extends Feature {
  copy_tags(data, e) {
    console.log(data, e);
    e.preventDefault();
    if (data.mode === "another_child") {
      $("#post_tag_string").val($("#post_tag_string").val() + ` child:${data.post.dataset.id}`);
      $("#post_tag_string").trigger("input");
      return;
    }

    /* Exclude some tags:
     * https://danbooru.donmai.us/tags?search[name_or_alias_matches]=*_commentary&limit=1000
     * https://danbooru.donmai.us/tags?search[name_or_alias_matches]=*_sample&limit=1000
     * https://danbooru.donmai.us/tags?search[name_or_alias_matches]=bad_*_id&limit=1000
     */
    const tags = sanitize_tag_string(data.post.dataset.tags).filter(tag => tag === "social_commentary" || !(tag === "commentary" || tag === "commentary_request" || tag.endsWith("_commentary") || tag.endsWith("_sample") || tag.match(/bad_[a-z]+_id/) || DO_NOT_COPY_LIST.includes(tag)));
    const was_translated = tags.includes("translated");
    if (was_translated) {
      /* Assume Danbooru only gives us correct tag strings */
      tags.splice(tags.indexOf("translated"), 1);
    }
    switch (data.mode) {
      case "parent":
        $("#post_parent_id").val(data.post.dataset.id);
        tags.push(`parent:${data.post.dataset.id}`);
        break;
      case "child":
        tags.push(`child:${data.post.dataset.id}`);
        break;
    }
    $("#post_tag_string").val(tags.join(" ")).trigger("change");

    // TODO: fix
    // tags_field.scrollTop(tags_field[0].scrollHeight);

    $(`#post_rating_${data.post.dataset.rating}`).click();
    $(".tab.source-tab")[0].click();
    if (was_translated) {
      notice(mount(VM.h(VM.Fragment, null, VM.h("span", null, " Tags copied. Please check the "), VM.h("a", {
        class: "tag-type-5",
        href: "/wiki_pages/commentary",
        target: "_blank"
      }, "commentary"), VM.h("span", null, " and "), VM.h("a", {
        class: "tag-type-5",
        href: "/wiki_pages/translation_request",
        target: "_blank"
      }, "translation"), VM.h("span", null, " tags."))));
    } else {
      notice(mount(VM.h(VM.Fragment, null, VM.h("span", null, " Tags copied. Please check the "), VM.h("a", {
        class: "tag-type-5",
        href: "/wiki_pages/commentary",
        target: "_blank"
      }, "commentary"), VM.h("span", null, " tags."))));
    }
  }
  process_elements() {
    for (const post of document.querySelectorAll(".similar-images-component article")) {
      const target = post.querySelector(":has(> div > .iqdb-similarity-score)");
      target.appendChild(mount(VM.h("div", null, "Make: ", VM.h("a", {
        class: "awoo-link",
        href: "#",
        onclick: this.copy_tags.bind(this, {
          post,
          mode: "parent"
        })
      }, "parent"), VM.h("span", {
        class: "awoo-sep"
      }, " | "), VM.h("a", {
        class: "awoo-link",
        href: "#",
        onclick: this.copy_tags.bind(this, {
          post,
          mode: "another_child"
        })
      }, "nth child"), VM.h("span", {
        class: "awoo-sep"
      }, " | "), VM.h("a", {
        class: "awoo-link",
        href: "#",
        onclick: this.copy_tags.bind(this, {
          post,
          mode: "child"
        })
      }, "child"))));
    }
  }
  enable() {
    logger$3.info("Enabling");
    const mutation_callback = (mutations, observer) => {
      for (const mutation of mutations) {
        switch (mutation.type) {
          case "childList":
            for (const node of mutation.addedNodes) {
              if (node.className === "similar-images-component") {
                this.process_elements();
                // observer.disconnect();
                return;
              }
            }
            break;
        }
      }
    };
    const observer = new MutationObserver(mutation_callback);
    observer.observe(document.getElementById("iqdb-similar"), {
      subtree: true,
      childList: true
    });
  }
  disable() {
    logger$3.info("Disabling");
  }
}
_OneUpFeature = OneUpFeature;
_OneUpFeature.register("OneUp", _OneUpFeature, "Automatic tag copying when 1upping");var css_248z$1 = ".media-asset-component{--maybe-max-height:calc(100vh - max(1rem, var(--header-visible-height)));--height:calc(max(var(--min-asset-height), var(--maybe-max-height)));max-height:var(--height)!important;min-height:var(--height)!important;overflow:hidden!important;position:sticky!important}.media-asset-component .media-asset-container{height:100%!important;width:100%!important}.media-asset-component .media-asset-zoom-level{cursor:pointer;pointer-events:all;z-index:1}.media-asset-component .media-asset-image{cursor:default;max-height:100%!important;max-width:100%!important}.media-asset-component .media-asset-panzoom{align-items:center;display:flex;flex:1;height:100%;justify-content:center;width:100%}.upload-image-container{overflow-x:hidden}";var _PanzoomFeature;

/**
 * Based on hdk5's panzoom:
 * https://github.com/hdk5/danbooru.user.js/blob/master/dist/mediaasset-panzoom.user.js
 */

const logger$2 = new Logger("Panzoom");
class PanzoomFeature extends Feature {
  constructor(...args) {
    super(...args);
    this._panzoom = $(mount(VM.h("div", {
      class: "media-asset-panzoom"
    })));
  }
  _fit() {
    this._panzoom_instance.zoomAbs(0, 0, 1);
    this._panzoom_instance.moveTo(0, 0);
  }
  _update_zoom() {
    this._zoom_level.removeClass("hidden").text(`${Math.round(100 * this._zoom_level_value())}%`);

    // Rendering without smoothing makes checking for artifacts easier
    this._container.css("image-rendering", this._zoom_level_value() > 1 ? "pixelated" : "auto");
  }
  _zoom_level_value() {
    return (this._image.width() || 0) * this._panzoom_instance.getTransform().scale / parseFloat(this._image.attr("width") || "0");
  }
  enable() {
    logger$2.info("Enabling");
    GM_addStyle(css_248z$1);
    const initializer = () => {
      this._component = $(".media-asset-component");
      this._container = this._component.find(".media-asset-container");
      this._image = this._component.find(".media-asset-image");
      this._zoom_level = this._component.find(".media-asset-zoom-level");
      this._component.removeClass("media-asset-component-fit-height");
      this._panzoom.insertBefore(this._image);
      this._image.detach().appendTo(this._panzoom);
      this._image.off();
      this._panzoom_instance = panzoom(this._panzoom[0]);
      this._fit();
      this._zoom_level.on("click", _ => this._fit());
      this._update_zoom();
      this._panzoom_instance.on("zoom", _ => this._update_zoom());
      new ResizeObserver(_ => this._update_zoom()).observe(this._image[0]);
    };
    $(initializer);
  }
  disable() {
    logger$2.info("Disabling");
  }
}
_PanzoomFeature = PanzoomFeature;
_PanzoomFeature.register("Panzoom", _PanzoomFeature, "Pan & zoom on media assets");var css_248z = ".awoo-recently-added{background:var(--wiki-page-versions-diff-ins-background)}";var _UITweaks;
const logger$1 = new Logger("UITweaks");
class UITweaks extends Feature {
  _feedback_direct_link() {
    const make_link = id => mount(VM.h("a", {
      href: `/user_feedbacks/${id}`
    }, "View"));
    const table = $("#user-feedbacks-table");
    table.find("th.control-column").text("Control");
    table.find("tbody > tr").each((_, el) => {
      const tr = $(el);
      const link = make_link(tr.data("id"));
      if (tr.data("creator-id") === Danbooru.CurrentUser.data("id")) {
        tr.find(".control-column").append(" | ").append(link);
      } else {
        tr.find(".control-column").append(link);
      }
    });
  }
  _profile_stats() {
    const rows = $(".user-statistics tr").map((_, e) => $(e));
    const get_row = header => {
      for (const row of rows) {
        if (row.find("th").text() === header) {
          return row.find("td");
        }
      }
      throw new Error(`Couldn't find row: ${header}`);
    };
    const get_count = hdr => $(document.body).data(`user-${hdr}-count`);
    get_row("Posts").append(`(${(get_count("post-upload") / get_count("post-update") * 100 || 0).toFixed(2)}% of post changes)`);
    const deleted = get_row("Deleted Posts");
    deleted.append(`(${(+deleted.find("a").text() / get_count("post-upload") * 100 || 0).toFixed(2)}% of uploads)`);
  }
  async _view_count() {
    const views = await GM.xmlHttpRequest({
      method: "GET",
      url: `https://isshiki.donmai.us/post_views/${$(document.body).data("post-id")}`
    }).then(e => e.responseText);
    $("#post-info-favorites").after(mount(VM.h("li", {
      id: "post-info-views"
    }, `Views: ${views}`)));
  }
  async _recent_tags() {
    /* Based on Nameless Contributor's userscript */

    const versions = await $.getJSON("/post_versions.json", {
      "search": {
        "post_id": $(document.body).data("post-id")
      },
      "limit": 1,
      "only": "added_tags,rating_changed,source_changed,version"
    });
    if (versions.length !== 1 || versions[0].version === 1) {
      return;
    }
    const [version] = versions;
    for (const tag of $("#tag-list li")) {
      if (version.added_tags.includes(tag.dataset.tagName)) {
        tag.classList.add("awoo-recently-added");
      }
    }
    if (version.rating_changed) {
      $("#post-info-rating").addClass("awoo-recently-added");
    }
    if (version.source_changed) {
      $("#post-info-source").addClass("awoo-recently-added");
    }
  }
  _create_artist_wiki() {
    const container = $("#view-artist-link").parent();
    if (container.has("#view-wiki-link").length === 0) {
      const artist_name = new URLSearchParams($("#a-show > div.flex.items-center.gap-2 > a").attr("href").split("?")[1]).get("tags");
      container.prepend(mount(VM.h(VM.Fragment, null, VM.h("a", {
        id: "view-wiki-link",
        href: `/wiki_pages/new?wiki_page[title]=${artist_name}`,
        target: "_blank"
      }, "Create wiki"), VM.h("span", null, " | "))));
    }
  }
  enable() {
    logger$1.info("Enabling");
    GM_addStyle(css_248z);
    switch (PageManager.current_page()) {
      case Page.UserFeedbacks:
        this._feedback_direct_link();
        break;
      case Page.ViewUser:
        this._profile_stats();
        break;
      case Page.ViewPost:
        if (PageManager.is_danbooru()) {
          this._view_count();
        }
        this._recent_tags();
        break;
      case Page.ViewArtist:
        this._create_artist_wiki();
        break;
    }
  }
  disable() {
    logger$1.info("Disabling");
  }
}
_UITweaks = UITweaks;
_UITweaks.register("UITweaksFeature", _UITweaks, "Various UI tweaks");const feature_mapping = {
  [Page.UploadSingle]: [BetterTagBoxFeature, OneUpFeature, PanzoomFeature],
  [Page.UploadMultiple]: [],
  [Page.ViewPost]: [BetterTagBoxFeature, UITweaks],
  [Page.ViewMediaAsset]: [PanzoomFeature],
  [Page.UserFeedbacks]: [UITweaks],
  [Page.ViewUser]: [UITweaks],
  [Page.ViewArtist]: [UITweaks]
};
const logger = new Logger("Awoobooru4");
const features = feature_mapping[PageManager.current_page()];
if (!features || features.length === 0) {
  logger.info(`No features for ${Page[PageManager.current_page()]}`);
} else {
  logger.info(`Initializing ${Page[PageManager.current_page()]} with ${features.length} feature${features.length === 1 ? "" : "s"}:`, features.map(f => f.name).join(", "));
}
if ((features == null ? void 0 : features.length) > 0) {
  Options.enable(features);
}

// Always had this for the options menu
GM_addStyle(css_248z$2);})();