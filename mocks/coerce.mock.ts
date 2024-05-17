import { JestMock } from "@mosconautas/test";
import type {
    ICoerceArray,
    ICoerceBoolean,
    ICoerceDate,
    ICoerceNumber,
    ICoercePlainObject,
    ICoerceString,
} from "../src";

export class CoerceArrayMock extends JestMock implements ICoerceArray {
    public get toArray(): jest.Mock {
        return this.that;
    }
}

export class CoercePlainObjectMock extends JestMock implements ICoercePlainObject {
    public get toPlainObject(): jest.Mock {
        return this.that;
    }
}

export class CoerceNumberMock extends JestMock implements ICoerceNumber {
    public get toNumber(): jest.Mock {
        return this.that;
    }
}

export class CoerceStringMock extends JestMock implements ICoerceString {
    // @ts-ignore
    public get toString(): jest.Mock {
        return this.that;
    }
}

export class CoerceBooleanMock extends JestMock implements ICoerceBoolean {
    public get toBoolean(): jest.Mock {
        return this.that;
    }
}

export class CoerceDateMock extends JestMock implements ICoerceDate {
    public get toDate(): jest.Mock {
        return this.that;
    }
}
