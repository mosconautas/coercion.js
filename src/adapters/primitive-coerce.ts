import { DateTimeFns } from "@mosconautas/datetime";
import type { ICoerce } from "../coerce";

export class PrimitiveCoerce implements ICoerce {
    public static readonly instance = new PrimitiveCoerce();

    public toDate(value: any): Date {
        if (value instanceof Date) {
            return value;
        }

        if (typeof value === "number") {
            return new DateTimeFns(value);
        }

        if (typeof value === "string") {
            const date = new DateTimeFns(value);
            if (date.isValid) {
                return date;
            }
        }

        return new DateTimeFns(Number.NaN);
    }

    public toPlainObject<T>(value: T): T;
    public toPlainObject<T>(value: T[]): T[];
    public toPlainObject<T>(value: T | T[]): T | T[] {
        if (value === null || value === undefined) {
            return value;
        }

        if (Array.isArray(value)) {
            return value.map((item) => this.toPlainObject(item));
        }

        if (typeof value === "object") {
            const plainObject = {} as T;

            for (const key in value) {
                plainObject[key] = this.toPlainObject(value[key]);
            }

            return plainObject;
        }

        return value;
    }

    public toArray<T>(value: T | T[]): T[] {
        return Array.isArray(value) ? value : [value];
    }

    public toNumber(value: any): number {
        if (typeof value === "number") {
            return value;
        }

        if (typeof value === "string") {
            const number = Number(value);
            if (!Number.isNaN(number)) {
                return number;
            }
        }

        return Number.NaN;
    }

    public toString(value: any): string {
        return String(value);
    }

    public toBoolean(value: any): boolean {
        if (typeof value === "boolean") {
            return value;
        }

        if (typeof value === "number") {
            return value !== 0;
        }

        if (typeof value === "string") {
            const lowerCaseValue = value.toLowerCase();

            if (lowerCaseValue === "true") {
                return true;
            }
            if (lowerCaseValue === "false") {
                return false;
            }

            const number = Number(value);
            if (!Number.isNaN(number)) {
                return number !== 0;
            }

            return false;
        }

        return false;
    }
}

export namespace PrimitiveCoerce {
    // biome-ignore lint/suspicious/noShadowRestrictedNames: <explanation>
    export const toString = PrimitiveCoerce.instance.toString.bind(PrimitiveCoerce.instance);
    export const toDate = PrimitiveCoerce.instance.toDate.bind(PrimitiveCoerce.instance);
    export const toPlainObject = PrimitiveCoerce.instance.toPlainObject.bind(PrimitiveCoerce.instance);
    export const toArray = PrimitiveCoerce.instance.toArray.bind(PrimitiveCoerce.instance);
    export const toNumber = PrimitiveCoerce.instance.toNumber.bind(PrimitiveCoerce.instance);
    export const toBoolean = PrimitiveCoerce.instance.toBoolean.bind(PrimitiveCoerce.instance);
}
