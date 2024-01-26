export interface ICoerce
	extends ICoerceArray,
		ICoercePlainObject,
		ICoerceNumber,
		ICoerceString,
		ICoerceBoolean,
		ICoerceDate {}

export interface ICoerceArray {
	toArray<T>(value: T | T[]): T[];
}

export interface ICoercePlainObject {
	toPlainObject<T>(value: T): T;
	toPlainObject<T>(value: T[]): T[];
}

export interface ICoerceNumber {
	toNumber(value: any): number;
}

export interface ICoerceString {
	toString(value: any): string;
}

export interface ICoerceBoolean {
	toBoolean(value: any): boolean;
}

export interface ICoerceDate {
	toDate(value: any): Date;
}
