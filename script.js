function makeChange(amount) {
    const coins = [25, 10, 5, 1];
    const result = {};

    for (let coin of coins) {
        result[coin] = Math.floor(amount / coin);
        amount %= coin;
    }

    return result;
}

console.log(makeChange(87));

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }

    return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9, 11], 7));

function bubbleSort(arr) {
    let result = [...arr];

    for (let i = 0; i < result.length; i++) {
        for (let j = 0; j < result.length - i - 1; j++) {
            if (result[j] > result[j + 1]) {
                [result[j], result[j + 1]] = [result[j + 1], result[j]];
            }
        }
    }

    return result;
}

console.log(bubbleSort([5, 2, 9, 1, 5, 6]));

function fibonacci(n, memo = {}) {
    if (n <= 1) return n;
    if (memo[n]) return memo[n];

    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
    return memo[n];
}

console.log(fibonacci(10));

class Stack {
    constructor() {
        this.items = [];
    }

    push(item) {
        this.items.push(item);
    }

    pop() {
        return this.items.pop();
    }

    peek() {
        return this.items[this.items.length - 1];
    }
}

const taskStack = new Stack();
taskStack.push("Task 1");
taskStack.push("Task 2");
taskStack.push("Task 3");
console.log(taskStack.peek());
console.log(taskStack.pop());

class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(item) {
        this.items.push(item);
    }

    dequeue() {
        return this.items.shift();
    }

    peek() {
        return this.items[0];
    }
}

const taskQueue = new Queue();
taskQueue.enqueue("Task A");
taskQueue.enqueue("Task B");
taskQueue.enqueue("Task C");
console.log(taskQueue.peek());
console.log(taskQueue.dequeue());

const taskTable = {
    1: "Write Code",
    2: "Test Application",
    3: "Submit Assignment"
};

console.log(taskTable[2]);

const priorityQueue = [
    { task: "Low Priority Task", priority: 3 },
    { task: "High Priority Task", priority: 1 },
    { task: "Medium Priority Task", priority: 2 }
];

priorityQueue.sort((a, b) => a.priority - b.priority);
console.log(priorityQueue);

function countVowels(str) {
    const vowels = "aeiou";
    let count = 0;

    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) count++;
    }

    return count;
}

console.log(countVowels("hello world"));

const graph = {
    A: ["B", "C"],
    B: ["D"],
    C: ["D"],
    D: []
};

function printNeighbors(node) {
    console.log(graph[node]);
}

printNeighbors("A");

function bfsShortestPath(graph, start, end) {
    const queue = [[start]];
    const visited = new Set();

    while (queue.length > 0) {
        const path = queue.shift();
        const node = path[path.length - 1];

        if (node === end) return path;

        if (!visited.has(node)) {
            visited.add(node);
            for (let neighbor of graph[node]) {
                queue.push([...path, neighbor]);
            }
        }
    }

    return null;
}

console.log(bfsShortestPath(graph, "A", "D"));
