import Logger from "../utils/Logger";
import { Tag } from "./Tag";

const logger = new Logger("EditHistory");

export class EditHistory {
    private _history: Tag[] = [];

    public push(tag: Tag) {
        this._history.push(tag);
    }

    public pop(): Tag | undefined {
        return this._history.pop();
    }
}
