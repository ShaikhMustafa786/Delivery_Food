imp;
/*
hOW WE CREATE NESTED DIV IN REACT
EXP: 
<diV>
<diV>
<h1>Im a H1 Tag</h1> 
<h2>Im a H2 Tag</h2> 
</diV>
</diV>

ReactElement(object) = HTML (Browser Understand)

*/ const parent = React.createElement('div', {
    id: 'parent'
}, [
    React.createElement('div', {
        id: 'child'
    }, [
        React.createElement('h1', {}, "Im a H1 Tag"),
        React.createElement('h2', {}, "Im a H2 Tag")
    ]),
    React.createElement('div', {
        id: 'child2'
    }, [
        React.createElement('h1', {}, "Im a H1 Tag"),
        React.createElement('h2', {}, "Im a H2 Tag")
    ])
]);
console.log(parent);
// const heading =  React.createElement(
//     'h1',
//     {id : 'heading'},
//     'Hello World From React!'
// ); 
// Object
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);

//# sourceMappingURL=Namaste-React.6bd02f5a.js.map
