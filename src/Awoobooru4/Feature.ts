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

    protected static class_name: string;

    protected static register(name: string, type: typeof Feature) {
        type.class_name = name;

        Options.register_feature(this);
    }
}
