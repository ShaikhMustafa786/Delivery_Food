import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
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

*/

// const parent=React.createElement('div', {id :'parent'}, [
//     React.createElement('div', {id :'child'}, 
//     [React.createElement('h1', {}, "Im a H1 Tag"),
//     React.createElement('h2', {}, "Im a H2 Tag")]),
//     React.createElement('div', {id :'child2'}, 
//     [React.createElement('h1', {}, "Im a H1 Tag"),
//     React.createElement('h2', {}, "Im a H2 Tag")])]
// );

// console.log(parent);
// const heading =  React.createElement(
//     'h1',
//     {id : 'heading'},
//     'Hello World From React!'
// ); 
// Object
// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(heading);

// const JsxHeading = (
// <h1 className="head" tabIndex="2">
//     Hello World From JSX
//     </h1>);
// console.log(JsxHeading);

// //component composition
//  //React Functional Component

//  const HeadingComponent = () => (
//     <div id="container">
//      {JsxHeading}
//         <h1 className="heading">Namaste React Functional Component</h1>
//     </div>
//  );




const AppLayout = () => {
   return (
    <div className="app">
        <Header />
        <Outlet />
    </div>
   );
};

const appRouter = createBrowserRouter([

    { 
        path : "/",
        element : <AppLayout />,
        children : [
    {
        path : "/",
        element : <Body />,
    },
    { 
        path : "/about",
        element : <About />,
    },

    { 
        path : "/contact",
        element : <Contact />,
    },
        ],
        errorElement : <Error />
    },

   
   
]);

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<RouterProvider router={appRouter}/>);