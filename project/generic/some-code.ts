import * as UI from '@sys-ui';
export class Foo {
    #data: UI.Widget['selectedData'] = null;
    get data() {
        return this.#data;
    }
}
