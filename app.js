async function scanBarcode(code){
    const response = await fetch("http://localhost:4000/inventory/barcode/" + code);
    const product = await response.json();
    document.getElementById("product").innerText = product.name;
}