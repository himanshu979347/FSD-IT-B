// const image=React.createElement("img",{
//     src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9160U_ZMVnqlqSCXS-W_6uKPGkcwSPYAdrQ&s",
//     width:"150",
//     height:"150",
//     alt:"Book image"
// },null);


function Book(props){
 const image=React.createElement("img",
    {
        src: props.image,
        width: 150,
        height: 150,
        alt: "Book Image"
    }
 );
 const h4=React.createElement("h4",{price: props.price});
 const child=React.createElement("div",{className: "card"},image,h4);
 return (child);
}
const books=[{
    image: "",
    price: 235
},{
    image: "",
    price: 245
},{
    image: "",
    price: 335
}];
const bookele=books.map(p=>(
    
))
const parent=document.getElementById("root");
const root=ReactDOM.createRoot(parent);

root.render(React.createElement(Book,{image: image1,
                                   price: price1
}));








// const h4=React.createElement("h4",null,"Price: 325/-");
// const child=React.createElement("div",
//     {className: "card"}, image,h4);
// const parent=document.getElementById("root");
// const root=ReactDOM.createRoot(parent);
// root.render(child);
//         ReactDOM.render(child, parent)    
