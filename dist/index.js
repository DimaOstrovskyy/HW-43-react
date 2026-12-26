"use strict";

function getPromise() {
    return new Promise((resolve) => {
        resolve(['Text', 50]);
    });
}
getPromise().then((data) => {
    console.log(data);
});
function compare(top, bottom) {
    return {
        name: top.name,
        color: top.color,
        position: bottom.position,
        weight: bottom.weight,
    };
}

function merge(objA, objB) {
    return Object.assign(objA, objB);
}
class Component {
    constructor(props) {
        this.props = props;
    }
}
class Page extends Component {
    pageInfo() {
        console.log(this.props.title);
    }
}

console.log(compare({ name: 'Max', color: 'blue' }, { position: 1, weight: 75 }));
console.log(merge({ name: 'Max' }, { age: 21 }));
const page = new Page({ title: 'TypeScript' });
page.pageInfo();
//# sourceMappingURL=index.js.map