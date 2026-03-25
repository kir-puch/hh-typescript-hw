/*
Задание 3: Реализуйте memoize для функций

Ограничения:
- Аргументы функции — только строки или числа (для упрощения)
- Кэшируйте результат по аргументам
*/

type Primitive = string | number;

function memoize<A extends Primitive[], T>(fn: (...args: A) => T): (...args: A) => T {
    const cache = new Map<string, T>();

    return function (this: unknown, ...args: A): T {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            // console.log("cached")
            return cache.get(key) as T;
        }
        // console.log("not in cache, executing..")

        const result = fn.apply(this, args);
        cache.set(key, result);

        return result;
    }
}

const slowAdd = (a: Primitive, b: Primitive) => {
    return a as number + (b as number);
};

const memoAdd = memoize(slowAdd);
console.log(memoAdd(1, 2)); // возвращает 3
console.log(memoAdd(1, 2)); // из кэша, возвращает 3

const obj = {
    value: 10,
    add(a: number) {
        return this.value + a;
    },
    memoAdd: null as ((...args: number[]) => number) | null,
};

obj.memoAdd = memoize(obj.add);
console.log(obj.memoAdd(5));
