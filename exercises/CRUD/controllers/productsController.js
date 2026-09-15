let products = [
    { id: 101, name: "Wireless Mouse", price: 79.9, stock: 25 },
    { id: 102, name: "Mechanical Keyboard", price: 199.0, stock: 10 },
    { id: 103, name: "USB-C Hub", price: 59.5, stock: 0 }
];

exports.getAllProducts = (req, res) => {
    res.json(products);
};

exports.getProductById = (req, res) => {
    res.json(products.find((product) => product.id == req.params.id));  //find the product id that is same with the request id
};

exports.addNewProduct = (req, res) => {
    products.push(req.body); //takes the added product and add it to the end of products array
    res.json(products); // this will send the new array with the new added product
};

exports.updateProduct = (req, res) => {
    const updatedProduct = req.body; //req.body = the detail changes
    const updatedProducts = products.map((product) => {
        const id = product.id;
        return product.id === Number(req.params.id) ? { id, ...updatedProduct } : product;
    });
    products = updatedProducts
    res.json(products);
};

exports.deleteProduct = (req, res) => {
    const newProducts = products.filter((product) => product.id !== Number(req.params.id));
    products = newProducts;
    res.json(products);
};

// Client request data or service from a central service