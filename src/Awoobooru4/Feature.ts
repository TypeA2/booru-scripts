import Options from "./Options";

export default abstract class Feature {
    public abstract enable(): void;
    public abstract disable(): void;

    public get name(): string { 
        return Feature.class_name;
    }

    public static get name(): string {
        return this.class_name;
    }

    public static get hint(): string {
        return this.usage_hint;
    }

    protected static class_name: string;
    protected static usage_hint: string;

    protected static register(name: string, type: typeof Feature, usage_hint: string = "") {
        type.class_name = name;
        type.usage_hint = usage_hint;

        Options.register_feature(this);
    }
}
