/**
 * Star Fish template cursor — same behavior as star-fish/js/magiccursor.js
 * (jQuery delegated mouseenter/leave + GSAP). Bundled with explicit gsap import.
 */
import $ from "jquery";
import gsap from "gsap";

class Cursor {
    constructor(options) {
        this.options = $.extend(
            true,
            {
                container: "body",
                speed: 0.7,
                ease: "expo.out",
                visibleTimeout: 300,
            },
            options
        );
        this.body = $(this.options.container);
        this.$el = $('<div class="cb-cursor"></div>');
        this.$text = $('<div class="cb-cursor-text"></div>');
        this.el = this.$el[0];
        this.visible = false;
        this.stick = false;
        this.init();
    }

    init() {
        this.$el.append(this.$text);
        this.body.append(this.$el);
        this.bind();
        this.move(-window.innerWidth, -window.innerHeight, 0);
    }

    bind() {
        const self = this;

        this.body
            .on("mouseleave", () => {
                self.hide();
            })
            .on("mouseenter", () => {
                self.show();
            })
            .on("mousemove", (e) => {
                this.pos = {
                    x: this.stick
                        ? this.stick.x - (this.stick.x - e.clientX) * 0.15
                        : e.clientX,
                    y: this.stick
                        ? this.stick.y - (this.stick.y - e.clientY) * 0.15
                        : e.clientY,
                };
                this.update();
            })
            .on("mousedown", () => {
                self.setState("-active");
            })
            .on("mouseup", () => {
                self.removeState("-active");
            })
            .on("mouseenter", "a,input,textarea,button", () => {
                self.setState("-pointer");
            })
            .on("mouseleave", "a,input,textarea,button", () => {
                self.removeState("-pointer");
            })
            .on("mouseenter", "iframe", () => {
                self.hide();
            })
            .on("mouseleave", "iframe", () => {
                self.show();
            })
            .on("mouseenter", "[data-cursor]", function () {
                self.setState(this.dataset.cursor);
            })
            .on("mouseleave", "[data-cursor]", function () {
                self.removeState(this.dataset.cursor);
            })
            .on("mouseenter", "[data-cursor-text]", function () {
                self.setText(this.dataset.cursorText);
            })
            .on("mouseleave", "[data-cursor-text]", function () {
                self.removeText();
            })
            .on("mouseenter", "[data-cursor-stick]", function () {
                self.setStick(this.dataset.cursorStick);
            })
            .on("mouseleave", "[data-cursor-stick]", function () {
                self.removeStick();
            });
    }

    setState(state) {
        if (state) this.$el.addClass(state);
    }

    removeState(state) {
        if (state) this.$el.removeClass(state);
    }

    setText(text) {
        this.$text.html(text);
        this.$el.addClass("-text");
    }

    removeText() {
        this.$el.removeClass("-text");
        this.$text.empty();
    }

    setStick(sel) {
        const target = $(sel);
        if (!target.length) return;
        const node = target.get(0);
        const bound = node.getBoundingClientRect();
        this.stick = {
            x: bound.left + bound.width / 2,
            y: bound.top + bound.height / 2,
        };
        this.move(this.stick.x, this.stick.y, 5);
    }

    removeStick() {
        this.stick = false;
    }

    update() {
        this.move();
        this.show();
    }

    move(x, y, duration) {
        gsap.to(this.el, {
            x: x || this.pos.x,
            y: y || this.pos.y,
            force3D: true,
            overwrite: true,
            ease: this.options.ease,
            duration: this.visible ? duration || this.options.speed : 0,
        });
    }

    show() {
        if (this.visible) return;
        clearTimeout(this.visibleTimer);
        this.$el.addClass("-visible");
        this.visibleTimer = setTimeout(() => {
            this.visible = true;
        }, 0);
    }

    hide() {
        clearTimeout(this.visibleTimer);
        this.$el.removeClass("-visible");
        this.visibleTimer = setTimeout(() => {
            this.visible = false;
        }, this.options.visibleTimeout);
    }
}

let started = false;

export function initStarfishCursor() {
    if (started) return;
    if (!document.body.classList.contains("helaly-premium")) return;
    if (!window.matchMedia("(min-width: 992px) and (pointer: fine)").matches) return;

    started = true;
    document.body.classList.add("magic-cursor-on");
    new Cursor();
}
