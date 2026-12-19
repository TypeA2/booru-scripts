// ==UserScript==
// @name        Upload stitcher
// @namespace   https://github.com/TypeA2/booru-scripts
// @match       *://*.donmai.us/uploads/*/assets
// @match       *://cos.lycore.co/uploads/*/assets
// @match       *://donmai.moe/uploads/*/assets
// @version     1.2.1
// @author      TypeA2
// @description Easily stitch multi-image uploads
// @require     https://cdn.jsdelivr.net/npm/@violentmonkey/dom@2
// @downloadURL https://github.com/TypeA2/booru-scripts/raw/refs/heads/master/dist/upload-stitch.user.js
// @updateURL   https://github.com/TypeA2/booru-scripts/raw/refs/heads/master/dist/upload-stitch.user.js
// @run-at      document-end
// @grant       GM_getValue
// @grant       GM_setValue
// ==/UserScript==

(function(){'use strict';class Logger {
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
}function mount(vnode) {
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
mount(VM.h("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  class: "icon svg-icon"
}, VM.h("path", {
  d: "M441 58.9L453.1 71c9.4 9.4 9.4 24.6 0 33.9L424 134.1 377.9 88 407 58.9c9.4-9.4 24.6-9.4 33.9 0zM209.8 256.2L344 121.9 390.1 168 255.8 302.2c-2.9 2.9-6.5 5-10.4 6.1l-58.5 16.7 16.7-58.5c1.1-3.9 3.2-7.5 6.1-10.4zM373.1 25L175.8 222.2c-8.7 8.7-15 19.4-18.3 31.1l-28.6 100c-2.4 8.4-.1 17.4 6.1 23.6s15.2 8.5 23.6 6.1l100-28.6c11.8-3.4 22.5-9.7 31.1-18.3L487 138.9c28.1-28.1 28.1-73.7 0-101.8L474.9 25C446.8-3.1 401.2-3.1 373.1 25zM88 64C39.4 64 0 103.4 0 152L0 424c0 48.6 39.4 88 88 88l272 0c48.6 0 88-39.4 88-88l0-112c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 112c0 22.1-17.9 40-40 40L88 464c-22.1 0-40-17.9-40-40l0-272c0-22.1 17.9-40 40-40l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24L88 64z"
})));
mount(VM.h("svg", {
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
};const logger = new Logger("upload-stitch");
const asset_count = $(".media-assets-container > article").length;
const square_sides = Math.sqrt(asset_count);
const can_square = Number.isInteger(square_sides);
if (asset_count > 1) {
  add_toolbar();
}
async function do_stitch(e) {
  e.preventDefault();
  const orientation = e.target.dataset.orientation;
  logger.info("Stitching", orientation);
  const dialog = make_dialog("Stitching", mount(VM.h(VM.Fragment, null, VM.h("div", {
    id: "stitch-dialog"
  }), VM.h("div", {
    id: "stitch-preview"
  }))));
  dialog.open();
  const progress = msg => $("#stitch-dialog").append(`<p>${msg}</p>`);
  const progress_replace = msg => $("#stitch-dialog p:last-child").html(msg);
  const progress_append = msg => $("#stitch-dialog p:last-child").append(msg);
  const progress_raw = msg => $("#stitch-dialog").append(msg);

  // Do the stuff
  progress(`Stitching ${asset_count} assets`);
  const upload_id = $("#a-index .media-assets-container article:first-child").data("upload-id");
  progress(`Fetching upload ${upload_id}...`);
  const data = await (await fetch(`/uploads/${upload_id}.json?only=id,source,media_asset_count,upload_media_assets[id,media_asset_id],media_assets[id,file_ext,image_width,image_height,variants]`)).json();
  {
    // Must sort by upload_media_asset ID since media assets can finish processing in any order
    const ma_uma_map = new Map();
    for (const uma of data.upload_media_assets) {
      ma_uma_map.set(uma.media_asset_id, uma.id);
    }
    data.media_assets.sort((a, b) => (ma_uma_map.get(a.id) || 0) - (ma_uma_map.get(b.id) || 0));
  }
  progress_append(" Done");
  progress("Validating data...");
  const msg = validate_dimensions(data, orientation);
  if (msg !== null) {
    progress(`Invalid stitch: ${msg}`);
    return;
  } else {
    progress_append(" OK");
  }
  const [width, height] = final_dimensions(data, orientation);
  const is_lossy_lossless = !data.media_assets.every(e => e.file_ext === "png");
  progress(`Stitching to ${width}&times;${height}, ${is_lossy_lossless ? "<code>lossy_lossless</code>" : "already lossless"}`);
  const cdn_host = new URL($("#a-index article img.media-asset-preview-image").attr("src")).host;
  progress(`Using <code>${cdn_host}</cdn>`);
  progress(`Fetching images (0 / ${asset_count})`);
  const images = [];
  for (let i = 0; i < data.media_asset_count; ++i) {
    const url = data.media_assets[i].variants.find(v => v.type === "original").url;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;
    await img.decode();
    images.push(img);
    progress_replace(`Fetching images (${i + 1} / ${asset_count})`);
  }
  const canvas = mount(VM.h("canvas", {
    width: width,
    height: height,
    style: "max-width: 100%;"
  }));
  $("#stitch-preview").append(canvas);
  progress("Stitching...");
  paste_images(canvas, images, orientation);
  progress_append(" OK");
  progress("Compressing...");
  const blob = await new Promise(resolve => canvas.toBlob(b => resolve(b), "image/png"));
  const file = new File([blob], `${upload_id}_${orientation}_stitch.png`);
  progress_append(` ${blob == null ? void 0 : blob.size} bytes`);
  if (blob.size > 100 * 1024 * 1024) {
    // Too big to upload, abort
    progress_raw(mount(VM.h("span", {
      style: "color: red;"
    }, "File too large, download it below and compress it elsewhere")));
    return;
  }
  let source_data = null;
  if (data.source) {
    progress("Fetching source data...");
    source_data = await (await fetch(`/source.json?${new URLSearchParams({
      url: data.source
    })}`)).json();
    progress_append(" Done");
  }
  const do_upload = async (new_tab = false) => {
    try {
      progress_raw(mount(VM.h("p", null, "Uploading... \xA0", VM.h("svg", {
        class: "icon svg-icon animate-spin",
        viewBox: "0 0 512 512"
      }, VM.h("path", {
        fill: "currentColor",
        d: "M304 48c0-26.5-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48s48-21.5 48-48zm0 416c0-26.5-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48s48-21.5 48-48zM48 304c26.5 0 48-21.5 48-48s-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48zm464-48c0-26.5-21.5-48-48-48s-48 21.5-48 48s21.5 48 48 48s48-21.5 48-48zM142.9 437c18.7-18.7 18.7-49.1 0-67.9s-49.1-18.7-67.9 0s-18.7 49.1 0 67.9s49.1 18.7 67.9 0zm0-294.2c18.7-18.7 18.7-49.1 0-67.9S93.7 56.2 75 75s-18.7 49.1 0 67.9s49.1 18.7 67.9 0zM369.1 437c18.7 18.7 49.1 18.7 67.9 0s18.7-49.1 0-67.9s-49.1-18.7-67.9 0s-18.7 49.1 0 67.9z"
      })))));
      const upload_id = await upload_file(file);
      progress_replace("Uploading... done");
      progress("Redirecting...");
      let tags = "stitched";
      if (is_lossy_lossless) {
        tags += " lossy-lossless";
      }
      const query = new URLSearchParams();
      if (data.source && source_data) {
        query.append("post[source]", source_data.page_url);
        query.append("post[artist_commentary][original_title]", source_data.artist_commentary.dtext_title);
        query.append("post[artist_commentary][original_description]", source_data.artist_commentary.dtext_description);
        for (const artist of source_data.artist.artists) {
          tags += ` ${artist.name}`;
        }
      }
      query.append("post[tag_string]", tags);
      const url = new URL(`${window.location.origin}/uploads/${upload_id}?${query}`).toString();
      if (new_tab) {
        var _window$open;
        (_window$open = window.open(url, "_blank")) == null || _window$open.focus();
        Danbooru.Dialog.close(dialog.dialog);
      } else {
        window.location.href = url;
      }
    } catch (error) {
      progress_replace(`Uploading... Error: ${error.message}`);
      return;
    }
  };
  if (auto_upload_enabled()) {
    await do_upload();
  } else {
    const prompt = mount(VM.h("p", null, "Upload in: ", VM.h("button", {
      type: "button",
      class: "btn button-primary",
      "data-target": "here"
    }, "This tab"), "\xA0", VM.h("button", {
      type: "button",
      class: "btn button-primary",
      "data-target": "there"
    }, "New tab")));
    $(prompt).on("click", "button", async e => {
      const target = e.target.dataset.target;
      e.target.disabled = true;
      $(prompt).find("button").prop("disabled", "disabled");
      $(prompt).find(`button[data-target]:not([data-target=${target}])`).remove();
      await do_upload(target === "there");
    });
    progress_raw(prompt);
  }
}
function auto_upload_enabled() {
  return GM_getValue("typea2:upload-stitch-auto-mode", true);
}
function set_auto_upload(state) {
  GM_setValue("typea2:upload-stitch-auto-mode", state);
}
function validate_dimensions(upload, mode) {
  switch (mode) {
    case "left":
    case "right":
      // Same height
      for (let i = 1; i < upload.media_asset_count; ++i) {
        if (upload.media_assets[i - 1].image_height != upload.media_assets[i].image_height) {
          return "Not all images are the same height";
        }
      }
      break;
    case "up":
    case "down":
      // Same width
      for (let i = 1; i < upload.media_asset_count; ++i) {
        if (upload.media_assets[i - 1].image_width != upload.media_assets[i].image_width) {
          return "Not all images are the same width";
        }
      }
      break;
    case "square":
      {
        // Everything in a column is the same width
        // Everything in a row is the same height
        const col_widths = [];
        const row_heights = [];
        for (let i = 0; i < upload.media_asset_count; ++i) {
          const row = Math.floor(i / square_sides);
          const col = i % square_sides;
          if (row === row_heights.length) {
            row_heights.push(upload.media_assets[i].image_height);
          } else if (upload.media_assets[i].image_height !== row_heights[row]) {
            return `Row ${i} has inconsistent heights`;
          }
          if (col === col_widths.length) {
            col_widths.push(upload.media_assets[i].image_width);
          } else if (upload.media_assets[i].image_width !== col_widths[row]) {
            return `Row ${i} has inconsistent widths`;
          }
        }
        break;
      }
  }
  return null;
}
function final_dimensions(upload, mode) {
  switch (mode) {
    case "left":
    case "right":
      return [upload.media_assets.reduce((a, b) => a + b.image_width, 0), upload.media_assets[0].image_height];
    case "up":
    case "down":
      return [upload.media_assets[0].image_width, upload.media_assets.reduce((a, b) => a + b.image_height, 0)];
    case "square":
      return [upload.media_assets.slice(0, square_sides).reduce((a, b) => a + b.image_width, 0), upload.media_assets.filter((_, idx) => idx % square_sides === 1).reduce((a, b) => a + b.image_height, 0)];
  }
}
function paste_images(canvas, images, mode) {
  const ctx = canvas.getContext("2d");
  switch (mode) {
    case "right":
      {
        let x = 0;
        for (let i = 0; i < images.length; ++i) {
          ctx.drawImage(images[i], x, 0);
          x += images[i].width;
        }
        break;
      }
    case "left":
      {
        let x = 0;
        for (let i = images.length - 1; i >= 0; --i) {
          ctx.drawImage(images[i], x, 0);
          x += images[i].width;
        }
        break;
      }
    case "down":
      {
        let y = 0;
        for (let i = 0; i < images.length; ++i) {
          ctx.drawImage(images[i], 0, y);
          y += images[i].height;
        }
        break;
      }
    case "up":
      {
        let y = 0;
        for (let i = images.length - 1; i >= 0; --i) {
          ctx.drawImage(images[i], 0, y);
          y += images[i].height;
        }
        break;
      }
    case "square":
      {
        let x = 0;
        let y = 0;
        for (let i = 0; i < images.length; ++i) {
          ctx.drawImage(images[i], x, y);
          if (i % square_sides === square_sides - 1) {
            // end of row
            y += images[i].height;
            x = 0;
          } else {
            x += images[i].width;
          }
        }
        break;
      }
  }
}
function add_toolbar() {
  const menu = mount(VM.h("span", {
    class: "tab-menu-item docking-menu-tab"
  }, VM.h("div", {
    class: "popup-menu inline-flex items-center h-full",
    "data-hide-on-click": "true"
  }, VM.h("a", {
    class: "popup-menu-button inactive-link",
    href: "#",
    "x-on:click.prevent": "true",
    "x-on:mousedown.prevent": "true"
  }, VM.h("svg", {
    class: "icon svg-icon",
    viewBox: "0 0 448 512",
    width: "40",
    height: "40"
  }, VM.h("path", {
    fill: "currentColor",
    d: "M120 256c0 30.9-25.1 56-56 56s-56-25.1-56-56s25.1-56 56-56s56 25.1 56 56zm160 0c0 30.9-25.1 56-56 56s-56-25.1-56-56s25.1-56 56-56s56 25.1 56 56zm104 56c-30.9 0-56-25.1-56-56s25.1-56 56-56s56 25.1 56 56s-25.1 56-56 56z"
  }))), VM.h("ul", {
    class: "popup-menu-content"
  }, VM.h("li", {
    "data-hide-on-click": "false"
  }, VM.h("label", {
    for: "upload-mode",
    style: "font-weight: bold;"
  }, VM.h("input", {
    type: "checkbox",
    class: "toggle-switch",
    id: "upload-mode",
    checked: auto_upload_enabled()
  }), " Auto upload")), VM.h("li", null, VM.h("a", {
    href: "#",
    class: "stitch-button",
    "data-orientation": "right"
  }, VM.h("svg", {
    class: "icon svg-icon",
    viewBox: "0 0 512 512",
    transform: "rotate(90)"
  }, VM.h("path", {
    fill: "currentColor",
    d: "M272 480h-96c-13.3 0-24-10.7-24-24V256H48.2c-21.4 0-32.1-25.8-17-41L207 39c9.4-9.4 24.6-9.4 34 0l175.8 176c15.1 15.1 4.4 41-17 41H296v200c0 13.3-10.7 24-24 24z"
  })), "Horizontal (right)")), VM.h("li", null, VM.h("a", {
    href: "#",
    class: "stitch-button",
    "data-orientation": "left"
  }, VM.h("svg", {
    class: "icon svg-icon",
    viewBox: "0 0 512 512",
    transform: "rotate(-90)"
  }, VM.h("path", {
    fill: "currentColor",
    d: "M272 480h-96c-13.3 0-24-10.7-24-24V256H48.2c-21.4 0-32.1-25.8-17-41L207 39c9.4-9.4 24.6-9.4 34 0l175.8 176c15.1 15.1 4.4 41-17 41H296v200c0 13.3-10.7 24-24 24z"
  })), "Horizontal (left)")), VM.h("li", null, VM.h("a", {
    href: "#",
    class: "stitch-button",
    "data-orientation": "down"
  }, VM.h("svg", {
    class: "icon svg-icon",
    viewBox: "0 0 512 512",
    transform: "rotate(180)"
  }, VM.h("path", {
    fill: "currentColor",
    d: "M272 480h-96c-13.3 0-24-10.7-24-24V256H48.2c-21.4 0-32.1-25.8-17-41L207 39c9.4-9.4 24.6-9.4 34 0l175.8 176c15.1 15.1 4.4 41-17 41H296v200c0 13.3-10.7 24-24 24z"
  })), "Vertical (down)")), VM.h("li", null, VM.h("a", {
    href: "#",
    class: "stitch-button",
    "data-orientation": "up"
  }, VM.h("svg", {
    class: "icon svg-icon",
    viewBox: "0 0 512 512"
  }, VM.h("path", {
    fill: "currentColor",
    d: "M272 480h-96c-13.3 0-24-10.7-24-24V256H48.2c-21.4 0-32.1-25.8-17-41L207 39c9.4-9.4 24.6-9.4 34 0l175.8 176c15.1 15.1 4.4 41-17 41H296v200c0 13.3-10.7 24-24 24z"
  })), "Vertical (up)"))))));
  if (can_square) {
    $(menu).find(".popup-menu-content").append(mount(VM.h("li", null, VM.h("a", {
      href: "#",
      class: "stitch-button",
      "data-orientation": "square"
    }, VM.h("svg", {
      class: "icon svg-icon",
      viewBox: "0 0 512 512"
    }, VM.h("path", {
      fill: "currentColor",
      d: "M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm88 64v64H64V96h88zm56 0h88v64H208V96zm240 0v64H360V96h88zM64 224h88v64H64V224zm232 0v64H208V224h88zm64 0h88v64H360V224zM152 352v64H64V352h88zm56 0h88v64H208V352zm240 0v64H360V352h88z"
    })), "Grid (", square_sides, "\xD7", square_sides, ")"))));
  }
  $(menu).on("click", "a.stitch-button", do_stitch);
  $(menu).on("input", "input#upload-mode", e => set_auto_upload(e.target.checked));
  $(menu).insertAfter("#a-index .tab-list > .tab:nth-child(3)");
  logger.info("Added toolbar", menu);
}
// Because it's hidden and this is easier
// https://github.com/danbooru/danbooru/blob/master/app/javascript/src/javascripts/utility.js#L155
async function upload_file(file) {
  const form_data = new FormData();
  form_data.append("upload[files][0]", file);
  const response = await fetch("/uploads.json", {
    method: "POST",
    headers: {
      "X-CSRF-Token": Danbooru.Utility.meta("csrf-token")
    },
    body: form_data
  });
  let upload = await response.json();
  while (upload.status !== "completed") {
    if (upload.status === "error") {
      throw new Error(_.escape(upload.error || "Unknown error"));
    }
    await new Promise(resolve => setTimeout(resolve, 250));
    upload = $.get(`/uploads/${upload.id}.json`);
  }
  return upload.id;
}})();