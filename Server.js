const http = require('http');
const fs = require('fs');
const url = require('url');
http.createServer((req, res) => {
 let parsedUrl = url.parse(req.url,true);
 let id = parsedUrl.query.id;
 console.log(id)
 
  if (req.url === "/products" && req.method === "GET") {
    res.end(fs.readFileSync("products.json", "utf-8"));
  } else if (req.url === "/products" && req.method === "POST") {
    let madhu = "";
    req.on("data", (chunk) => {
      madhu = madhu + chunk;
    });
    req.on("end", () => {
      let newProd = JSON.parse(madhu);
      
      let aob = JSON.parse(fs.readFileSync("products.json", "utf-8"));
      aob.push(newProd);

      fs.writeFile("products.json", JSON.stringify(aob), (err, data) => {
        if (!err) {
          res.end("Product Created Successfully");
        } else {
          res.end(err.message); // res.end() expects a string or Buffer, not an Error object
        }
      });
    });
  }

  // RECIPES GET
  else if (parsedUrl.pathname === "/products" && req.method === "GET" && id!== undefined) {
    let products = fs.readFileSync("products.json","utf-8");
    let aob = JSON.parse(products);
    let foundData =aob.find((e)=> {
        return e.id == id;
    })
    if(foundData) {
      res.end(JSON.stringify(foundData))
    }
    else{
      res.end("Product Not Found")
    }
  }

  // RECIPES POST
  else if (req.url === "/recipes" && req.method === "POST") {
    let madhu = "";

    req.on("data", (chunk) => {
      madhu = madhu + chunk;
    });

    req.on("end", () => {
      let newRecipe = JSON.parse(madhu);

      let aob = JSON.parse(fs.readFileSync("recipes.json", "utf-8"));
      aob.push(newRecipe);

      fs.writeFile("recipes.json", JSON.stringify(aob), (err, data) => {
        if (!err) {
          res.end("Recipe Created Successfully");
        } else {
          res.end(err.message);
        }
      });
    });
  }

}).listen(7175);